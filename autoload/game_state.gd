extends Node
## GameState — session state, mode flags and references shared by systems.

enum Mode { TITLE, FREEROAM, RACE, RESULTS }

const TIME_PRESETS := [
	{"name": "الغروب الذهبي", "short": "غروب", "clock": "17:40"},
	{"name": "ظهر الصحراء", "short": "ظهر", "clock": "12:30"},
	{"name": "ليل المدينة", "short": "ليل", "clock": "22:10"},
	{"name": "فجر الواحة", "short": "فجر", "clock": "06:10"},
]

const CAMERA_NAMES := ["مطاردة", "قريبة", "الكابينة", "المحرك"]

var mode: int = Mode.TITLE
var ui_open: String = ""
var controls_locked: bool = true

# shared references
var main: Node = null
var player: RigidBody3D = null
var world: Node3D = null
var activities: Node = null
var camera_rig: Camera3D = null
var audio: Node = null

var last_race_result: Dictionary = {}

func set_mode(m: int) -> void:
	if mode == m:
		return
	mode = m
	match mode:
		Mode.TITLE:
			controls_locked = true
		Mode.FREEROAM:
			controls_locked = ui_open != ""
		Mode.RACE:
			controls_locked = ui_open != ""
		Mode.RESULTS:
			controls_locked = true

func can_drive() -> bool:
	return not controls_locked and ui_open == "" and (mode == Mode.FREEROAM or mode == Mode.RACE)

func set_ui_open(menu_name: String) -> void:
	ui_open = menu_name
	EventBus.menu_changed.emit(menu_name)

func time_preset_info(index: int = -1) -> Dictionary:
	var i := GameSettings.time_preset if index < 0 else index
	return TIME_PRESETS[clampi(i, 0, TIME_PRESETS.size() - 1)]

func _process(delta: float) -> void:
	# light background idle: keep references valid, no game logic here
	if mode == Mode.TITLE:
		pass
	delta = delta

static func format_int(n: int) -> String:
	var s := str(absi(n))
	var out := ""
	while s.length() > 3:
		out = "," + s.substr(s.length() - 3) + out
		s = s.substr(0, s.length() - 3)
	out = s + out
	return ("-" if n < 0 else "") + out

static func format_time(seconds: float) -> String:
	if seconds <= 0.0:
		return "--:--.---"
	var total_ms := int(round(seconds * 1000.0))
	var ms := total_ms % 1000
	var total_s := total_ms / 1000
	var s := total_s % 60
	var m := total_s / 60
	return "%02d:%02d.%03d" % [m, s, ms]

static func format_gap(seconds: float) -> String:
	if seconds <= 0.0:
		return "—"
	return "+%.2f" % seconds
