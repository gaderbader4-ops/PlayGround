extends Node
## GameSettings — input map, assists and player preferences (persisted via SaveSystem).

signal changed(key: String)

const ACTION_KEYS := {
	"throttle": [KEY_W, KEY_UP],
	"brake": [KEY_S, KEY_DOWN],
	"steer_left": [KEY_A, KEY_LEFT],
	"steer_right": [KEY_D, KEY_RIGHT],
	"handbrake": [KEY_SPACE],
	"shift_up": [KEY_SHIFT, KEY_E],
	"shift_down": [KEY_CTRL, KEY_Q],
	"interact": [KEY_F],
	"reset_car": [KEY_R],
	"camera": [KEY_C],
	"map": [KEY_M, KEY_TAB],
	"pause": [KEY_ESCAPE, KEY_P],
	"time_cycle": [KEY_T],
	"horn": [KEY_H],
}

# Driving assists (can all be switched off independently)
var abs_enabled := true
var tcs_enabled := true
var esc_enabled := true
var steer_assist := true
var racing_line := true

# 0 = automatic, 1 = manual (with automatic clutch)
var transmission_mode := 0

# Audio / video
var volume_master := 0.85
var volume_music := 0.42
var volume_sfx := 0.80
var shadows_enabled := true
var show_hints := true

# 0 sunset, 1 noon, 2 night, 3 dawn
var time_preset := 0

func _ready() -> void:
	_setup_inputs()
	_ensure_buses()
	load_from_save()

func _setup_inputs() -> void:
	for action in ACTION_KEYS.keys():
		if not InputMap.has_action(action):
			InputMap.add_action(action, 0.2)
		for key in ACTION_KEYS[action]:
			var ev := InputEventKey.new()
			ev.physical_keycode = key
			if not _action_has_key(action, key):
				InputMap.action_add_event(action, ev)

func _action_has_key(action: String, key: int) -> bool:
	for ev in InputMap.action_get_events(action):
		if ev is InputEventKey and (ev.physical_keycode == key or ev.keycode == key):
			return true
	return false

func _ensure_buses() -> void:
	for bus_name in ["Music", "SFX", "Engine"]:
		if AudioServer.get_bus_index(bus_name) == -1:
			AudioServer.add_bus()
			var idx := AudioServer.bus_count - 1
			AudioServer.set_bus_name(idx, bus_name)
			AudioServer.set_bus_send(idx, "Master")
	# Engine is a sub-bus of SFX so the SFX slider controls it too.
	var eng_idx := AudioServer.get_bus_index("Engine")
	if eng_idx >= 0:
		AudioServer.set_bus_send(eng_idx, "SFX")

func load_from_save() -> void:
	var s: Dictionary = SaveSystem.load_settings()
	abs_enabled = bool(s.get("abs", true))
	tcs_enabled = bool(s.get("tcs", true))
	esc_enabled = bool(s.get("esc", true))
	steer_assist = bool(s.get("steer_assist", true))
	racing_line = bool(s.get("racing_line", true))
	transmission_mode = int(s.get("transmission", 0))
	volume_master = float(s.get("volume_master", 0.85))
	volume_music = float(s.get("volume_music", 0.42))
	volume_sfx = float(s.get("volume_sfx", 0.80))
	shadows_enabled = bool(s.get("shadows", true))
	show_hints = bool(s.get("hints", true))
	time_preset = int(s.get("time_preset", 0))
	apply_audio()

func to_dict() -> Dictionary:
	return {
		"abs": abs_enabled, "tcs": tcs_enabled, "esc": esc_enabled,
		"steer_assist": steer_assist, "racing_line": racing_line,
		"transmission": transmission_mode,
		"volume_master": volume_master, "volume_music": volume_music, "volume_sfx": volume_sfx,
		"shadows": shadows_enabled, "hints": show_hints, "time_preset": time_preset,
	}

func commit(key: String = "") -> void:
	apply_audio()
	SaveSystem.save_settings(to_dict())
	changed.emit(key)
	EventBus.settings_changed.emit()

func set_setting(key: String, value) -> void:
	match key:
		"abs": abs_enabled = bool(value)
		"tcs": tcs_enabled = bool(value)
		"esc": esc_enabled = bool(value)
		"steer_assist": steer_assist = bool(value)
		"racing_line": racing_line = bool(value)
		"transmission": transmission_mode = int(value)
		"volume_master": volume_master = float(value)
		"volume_music": volume_music = float(value)
		"volume_sfx": volume_sfx = float(value)
		"shadows": shadows_enabled = bool(value)
		"hints": show_hints = bool(value)
		"time_preset": time_preset = int(value)
		_: return
	commit(key)

func reset_defaults() -> void:
	abs_enabled = true
	tcs_enabled = true
	esc_enabled = true
	steer_assist = true
	racing_line = true
	transmission_mode = 0
	volume_master = 0.85
	volume_music = 0.42
	volume_sfx = 0.80
	shadows_enabled = true
	show_hints = true
	time_preset = 0
	apply_audio()
	SaveSystem.save_settings(to_dict())
	EventBus.settings_changed.emit()

func apply_audio() -> void:
	_set_bus_volume("Master", volume_master)
	_set_bus_volume("Music", volume_music)
	_set_bus_volume("SFX", volume_sfx)

func _set_bus_volume(bus_name: String, linear: float) -> void:
	var idx := AudioServer.get_bus_index(bus_name)
	if idx < 0:
		return
	AudioServer.set_bus_mute(idx, linear <= 0.001)
	AudioServer.set_bus_volume_db(idx, linear_to_db(clampf(linear, 0.001, 1.0)))
