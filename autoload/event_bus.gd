extends Node
## EventBus — decoupled cross-system signals. Nothing here holds game state.

signal credits_changed(value: int)
signal xp_changed(value: int)
signal car_changed(car_id: String)
signal settings_changed

signal toast(text: String, kind: String, detail: String)
signal interact_prompt_changed(text: String)
signal district_discovered(name: String)
signal time_preset_changed(index: int)

signal race_countdown(value: int)
signal race_started(event_id: String)
signal race_checkpoint()
signal race_finished(result: Dictionary)
signal race_cancelled

signal radar_triggered(speed_kmh: float, reward: int, is_record: bool)
signal drift_banked(zone_id: String, score: int, reward: int, is_record: bool)
signal collectible_collected(collected: int, total: int)

signal car_impact(strength: float)
signal car_reset
signal camera_changed(camera_name: String)

signal menu_changed(menu_name: String)
signal start_game_requested
