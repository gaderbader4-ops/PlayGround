extends Node
## SaveSystem — persistent profile (credits, cars, records, settings).
## Stored in user://masar_save.json and mirrored to browser localStorage on the web.

const SAVE_PATH := "user://masar_save.json"
const SAVE_VERSION := 1
const WEB_KEY := "masar_save_v1"

var data: Dictionary = {}

func _ready() -> void:
	load_game()

func default_data() -> Dictionary:
	return {
		"version": SAVE_VERSION,
		"credits": 20000,
		"xp": 0,
		"owned_cars": ["falcon_s", "reem_204"],
		"selected_car": "falcon_s",
		"events": {},
		"radars": {},
		"drift": {},
		"collectibles": [],
		"districts": [],
		"settings": {},
		"last_position": [],
		"stats": {
			"distance_km": 0.0,
			"top_speed": 0.0,
			"drift_total": 0,
			"races": 0,
			"wins": 0,
			"radars_best": 0,
		},
	}

func _deep_merge(base: Dictionary, incoming: Dictionary) -> Dictionary:
	var out := base.duplicate(true)
	for k in incoming.keys():
		if out.has(k) and out[k] is Dictionary and incoming[k] is Dictionary:
			out[k] = _deep_merge(out[k], incoming[k])
		else:
			out[k] = incoming[k]
	return out

func _web_read() -> String:
	var js = Engine.get_singleton("JavaScriptBridge")
	if js == null:
		return ""
	var res = js.call("eval", "localStorage.getItem('%s') || ''" % WEB_KEY)
	return str(res) if res != null else ""

func _web_write(text: String) -> void:
	var js = Engine.get_singleton("JavaScriptBridge")
	if js == null:
		return
	js.call("eval", "localStorage.setItem('%s', %s)" % [WEB_KEY, JSON.stringify(text)])

func load_game() -> void:
	data = default_data()
	var text := ""
	if OS.has_feature("web"):
		text = _web_read()
		if text.strip_edges() == "" and FileAccess.file_exists(SAVE_PATH):
			text = FileAccess.get_file_as_string(SAVE_PATH)
	elif FileAccess.file_exists(SAVE_PATH):
		text = FileAccess.get_file_as_string(SAVE_PATH)
	if text.strip_edges() != "":
		var parsed = JSON.parse_string(text)
		if parsed is Dictionary:
			data = _deep_merge(default_data(), parsed)
	# sanitize
	if not (data.get("selected_car", "") in data.get("owned_cars", [])):
		data["selected_car"] = "falcon_s"
		if not ("falcon_s" in data.get("owned_cars", [])):
			data["owned_cars"].append("falcon_s")
	data["credits"] = int(data.get("credits", 0))
	data["xp"] = int(data.get("xp", 0))

func save_game() -> void:
	var text := JSON.stringify(data)
	var f := FileAccess.open(SAVE_PATH, FileAccess.WRITE)
	if f:
		f.store_string(text)
		f.close()
	if OS.has_feature("web"):
		_web_write(text)

func reset_all() -> void:
	data = default_data()
	save_game()
	EventBus.credits_changed.emit(data["credits"])
	EventBus.xp_changed.emit(data["xp"])
	EventBus.car_changed.emit(data["selected_car"])

func credits() -> int:
	return int(data.get("credits", 0))

func add_credits(amount: int, _reason: String = "") -> int:
	data["credits"] = max(0, credits() + amount)
	EventBus.credits_changed.emit(data["credits"])
	save_game()
	return data["credits"]

func spend_credits(amount: int) -> bool:
	if credits() < amount:
		return false
	data["credits"] = credits() - amount
	EventBus.credits_changed.emit(data["credits"])
	save_game()
	return true

func add_xp(amount: int) -> void:
	data["xp"] = int(data.get("xp", 0)) + amount
	EventBus.xp_changed.emit(data["xp"])
	save_game()

func level() -> int:
	return 1 + int(sqrt(float(data.get("xp", 0)) / 400.0))

func level_progress() -> float:
	var xp := float(data.get("xp", 0))
	var lvl := level()
	var lower := pow(float(lvl - 1), 2.0) * 400.0
	var upper := pow(float(lvl), 2.0) * 400.0
	return clamp((xp - lower) / max(1.0, upper - lower), 0.0, 1.0)

func owns_car(car_id: String) -> bool:
	return car_id in data.get("owned_cars", [])

func selected_car() -> String:
	return str(data.get("selected_car", "falcon_s"))

func own_car(car_id: String) -> void:
	if not owns_car(car_id):
		data["owned_cars"].append(car_id)
	save_game()

func select_car(car_id: String) -> void:
	if owns_car(car_id):
		data["selected_car"] = car_id
		save_game()
		EventBus.car_changed.emit(car_id)

func event_record(event_id: String) -> Dictionary:
	return data.get("events", {}).get(event_id, {})

func is_event_completed(event_id: String) -> bool:
	return bool(event_record(event_id).get("completed", false))

func record_event(event_id: String, result: Dictionary) -> Dictionary:
	var rec: Dictionary = data["events"].get(event_id, {"completed": false, "best_time": 0.0, "best_pos": 99, "wins": 0, "runs": 0})
	var prev_best := float(rec.get("best_time", 0.0))
	rec["runs"] = int(rec.get("runs", 0)) + 1
	var new_record := false
	if prev_best <= 0.0 or float(result.get("time", 0.0)) < prev_best:
		rec["best_time"] = float(result.get("time", 0.0))
		new_record = true
	rec["best_pos"] = min(int(rec.get("best_pos", 99)), int(result.get("position", 99)))
	if int(result.get("position", 99)) == 1:
		rec["wins"] = int(rec.get("wins", 0)) + 1
	rec["completed"] = true
	data["events"][event_id] = rec
	save_game()
	return {"record": rec, "new_record": new_record}

func radar_best(radar_id: String) -> float:
	return float(data.get("radars", {}).get(radar_id, 0.0))

func record_radar(radar_id: String, speed_kmh: float) -> Dictionary:
	var prev := radar_best(radar_id)
	var is_record := speed_kmh > prev
	if is_record:
		data["radars"][radar_id] = speed_kmh
		data["stats"]["radars_best"] = max(float(data["stats"].get("radars_best", 0.0)), speed_kmh)
		save_game()
	return {"best": max(prev, speed_kmh), "is_record": is_record, "previous": prev}

func drift_best(zone_id: String) -> int:
	return int(data.get("drift", {}).get(zone_id, 0))

func record_drift(zone_id: String, score: int) -> Dictionary:
	var prev := drift_best(zone_id)
	var is_record := score > prev
	if is_record:
		data["drift"][zone_id] = score
		save_game()
	return {"best": max(prev, score), "is_record": is_record, "previous": prev}

func is_collected(collectible_id: String) -> bool:
	return collectible_id in data.get("collectibles", [])

func collect(collectible_id: String) -> bool:
	if is_collected(collectible_id):
		return false
	data["collectibles"].append(collectible_id)
	save_game()
	return true

func is_district_known(district_id: String) -> bool:
	return district_id in data.get("districts", [])

func discover_district(district_id: String) -> bool:
	if is_district_known(district_id):
		return false
	data["districts"].append(district_id)
	save_game()
	return true

func save_settings(settings: Dictionary) -> void:
	data["settings"] = settings.duplicate(true)
	save_game()

func load_settings() -> Dictionary:
	return data.get("settings", {}).duplicate(true)
