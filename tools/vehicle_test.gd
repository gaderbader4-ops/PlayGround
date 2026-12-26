extends Node3D
## Headless physics smoke test: runs scripted manoeuvres and prints telemetry.
## Run: godot --headless --path . res://tools/vehicle_test.tscn

var car: VehicleController
var t_start: float = 0.0

func _ready() -> void:
	var floor_body := StaticBody3D.new()
	floor_body.collision_layer = 1
	floor_body.set_meta("grip", 1.0)
	floor_body.set_meta("surface", "asphalt")
	var cs := CollisionShape3D.new()
	var box := BoxShape3D.new()
	box.size = Vector3(4000, 2, 4000)
	cs.shape = box
	cs.position.y = -1.0
	floor_body.add_child(cs)
	add_child(floor_body)

	var car_id := "falcon_s"
	if OS.has_environment("TEST_CAR"):
		car_id = OS.get_environment("TEST_CAR")
	var data: CarData = CarCatalog.load_car(car_id)
	car = VehicleController.new()
	car.configure(data, false)
	add_child(car)
	car.place_at(Vector3.ZERO, 0.0)
	await get_tree().physics_frame
	await get_tree().physics_frame
	print("=== TEST ", car_id, " ===")
	if OS.has_environment("ONLY_TOP"):
		await _test_top_speed()
		get_tree().quit()
		return
	await _test_idle()
	await _test_accel()
	await _test_top_speed()
	await _test_brake()
	await _test_slalom()
	await _test_launch_and_reverse()
	print("=== DONE ===")
	get_tree().quit()

func _sim(seconds: float, thr: float, brk: float, steer: float, hb: float = 0.0) -> void:
	var frames: int = int(round(seconds * 60.0))
	for i in frames:
		car.in_throttle = thr
		car.in_brake = brk
		car.in_steer = steer
		car.in_handbrake = hb
		await get_tree().physics_frame

func _reset(pos: Vector3 = Vector3.ZERO) -> void:
	car.place_at(pos, 0.0)
	await _sim(0.6, 0.0, 0.0, 0.0)

func _test_idle() -> void:
	await _reset()
	var p0: Vector3 = car.global_position
	await _sim(2.0, 0.0, 0.0, 0.0)
	print("IDLE settle: dy=", snappedf(car.global_position.y - p0.y, 0.001), " moved=", snappedf(car.global_position.distance_to(p0), 0.001), " yaw=", snappedf(car.rotation.y, 0.001))
	for i in 4:
		var w: VehicleController.Wheel = car.wheels[i]
		print("  wheel", i, " comp=", snappedf(w.compression, 0.001), " static=", snappedf(w.static_comp, 0.001), " Fz=", snappedf(w.Fz, 1.0))

func _test_accel() -> void:
	await _reset()
	var t := 0.0
	var t100 := -1.0
	var t200 := -1.0
	var max_lat := 0.0
	var trace: Array[String] = []
	var last_gear: int = car.gear
	while t < 32.0:
		car.in_throttle = 1.0
		car.in_brake = 0.0
		car.in_steer = 0.0
		await get_tree().physics_frame
		t += 1.0 / 60.0
		max_lat = maxf(max_lat, absf(car.v_side))
		if car.gear != last_gear:
			trace.append("g%d@%.1fs(%.0fkm/h)" % [car.gear, t, car.speed_kmh])
			last_gear = car.gear
		if OS.has_environment("DEBUG_TRACE") and int(round(t * 60.0)) % 15 == 0:
			print("  t=%.2f v=%.1f rpm=%.0f g=%d thr=%.2f Tout=%.0f kRL=%.2f FxRL=%.0f TdrRL=%.0f cut=%s" % [t, car.speed_kmh, car.engine_rpm, car.gear, car.throttle, car.engine_out_torque, car.wheels[2].slip_ratio, car.wheels[2].Fx, car.wheels[2].drive_torque, str(car.rev_cut)])
		if t100 < 0.0 and car.speed_kmh >= 100.0:
			t100 = t
		if t200 < 0.0 and car.speed_kmh >= 200.0:
			t200 = t
		if t > 12.0 and absf(car.accel_long) < 0.05:
			break
	print("ACCEL 0-100=", snappedf(t100, 0.01), "s 0-200=", snappedf(t200, 0.01), "s top=", snappedf(car.speed_kmh, 0.1), "km/h gear=", car.gear, " rpm=", snappedf(car.engine_rpm, 1.0), " max_lateral_drift=", snappedf(max_lat, 0.01), " shifts=", trace)
	print("  pos=", car.global_position, " upright_y=", snappedf(car.global_basis.y.y, 0.01), " x_drift=", snappedf(car.global_position.x, 0.01))

func _test_top_speed() -> void:
	await _reset()
	await _sim(1.0, 1.0, 0.0, 0.0)
	var t := 0.0
	while t < 20.0:
		car.in_throttle = 1.0
		await get_tree().physics_frame
		t += 1.0 / 60.0
		if OS.has_environment("DEBUG_TRACE") and int(round(t * 60.0)) % 30 == 0:
			print("  top t=%.1f v=%.1f aL=%.2f rpm=%.0f g=%d Tout=%.0f cut=%s tcs=%s kR=%.2f/%.2f FxR=%.0f/%.0f FxF=%.0f/%.0f Tdr=%.0f brk=%.2f hb=%.2f pos=%s" % [t, car.speed_kmh, car.accel_long, car.engine_rpm, car.gear, car.engine_out_torque, str(car.rev_cut), str(car.tcs_active), car.wheels[2].slip_ratio, car.wheels[3].slip_ratio, car.wheels[2].Fx, car.wheels[3].Fx, car.wheels[0].Fx, car.wheels[1].Fx, car.wheels[2].drive_torque, car.brake, car.handbrake, car.global_position])
	print("TOPSPEED after 21s: ", snappedf(car.speed_kmh, 0.1), " km/h gear=", car.gear, " rpm=", snappedf(car.engine_rpm, 1.0), " thr=", snappedf(car.throttle, 0.01))

func _test_brake() -> void:
	# ABS on
	GameSettings.abs_enabled = true
	await _reset()
	await _sim(0.5, 1.0, 0.0, 0.0)
	var t := 0.0
	while car.speed_kmh < 100.0 and t < 20.0:
		car.in_throttle = 1.0
		await get_tree().physics_frame
		t += 1.0 / 60.0
	car.in_throttle = 0.0
	var pos0: Vector3 = car.global_position
	var tb := 0.0
	var locked_frames: int = 0
	while car.speed_ms > 0.5 and tb < 12.0:
		car.in_throttle = 0.0
		car.in_brake = 1.0
		await get_tree().physics_frame
		tb += 1.0 / 60.0
		if car.wheels[0].locked:
			locked_frames += 1
	print("BRAKE_ABS 100-0: t=", snappedf(tb, 0.01), "s dist=", snappedf(pos0.distance_to(car.global_position), 0.1), "m locked_frames_FL=", locked_frames, " yaw=", snappedf(car.rotation.y, 0.02), " x=", snappedf(car.global_position.x, 0.02), " abs_on=", GameSettings.abs_enabled)
	# ABS off
	GameSettings.abs_enabled = false
	await _reset()
	await _sim(0.5, 1.0, 0.0, 0.0)
	t = 0.0
	while car.speed_kmh < 100.0 and t < 20.0:
		car.in_throttle = 1.0
		await get_tree().physics_frame
		t += 1.0 / 60.0
	pos0 = car.global_position
	tb = 0.0
	locked_frames = 0
	var slip_sum := 0.0
	while car.speed_ms > 0.5 and tb < 12.0:
		car.in_throttle = 0.0
		car.in_brake = 1.0
		await get_tree().physics_frame
		tb += 1.0 / 60.0
		if car.wheels[0].locked:
			locked_frames += 1
		slip_sum += car.wheels[0].slip_ratio
	print("BRAKE_NOABS 100-0: t=", snappedf(tb, 0.01), "s dist=", snappedf(pos0.distance_to(car.global_position), 0.1), "m locked_frames_FL=", locked_frames, " yaw=", snappedf(car.rotation.y, 0.02), " x=", snappedf(car.global_position.x, 0.02), " rear_locked=", car.wheels[2].locked)
	GameSettings.abs_enabled = true
	car.in_brake = 0.0
	await _sim(0.3, 0.0, 0.0, 0.0)

func _test_slalom() -> void:
	await _reset()
	# accelerate to ~70 km/h then steer left
	var t := 0.0
	while car.speed_kmh < 70.0 and t < 12.0:
		car.in_throttle = 1.0
		await get_tree().physics_frame
		t += 1.0 / 60.0
	var yaw0: float = car.rotation.y
	var max_roll := 0.0
	var max_lat_g := 0.0
	var t2 := 0.0
	var v0: float = car.speed_kmh
	while t2 < 2.0:
		car.in_throttle = 0.35
		car.in_steer = 0.55
		await get_tree().physics_frame
		t2 += 1.0 / 60.0
		max_roll = maxf(max_roll, absf(car.global_basis.x.y))
		max_lat_g = maxf(max_lat_g, absf(car.accel_lat) / 9.81)
	var pos_after: Vector3 = car.global_position
	print("TURN 2s @0.55 steer: v ", snappedf(v0, 0.1), "->", snappedf(car.speed_kmh, 0.1), "km/h dyaw=", snappedf(car.rotation.y - yaw0, 0.01), " rad, roll_sin=", snappedf(max_roll, 0.001), " max_lat_g=", snappedf(max_lat_g, 0.01), " upright=", snappedf(car.global_basis.y.y, 0.01), " pos=", pos_after, " slip_r=", snappedf(car.wheels[2].slip_angle, 0.02))
	# handbrake turn then release
	var yaw1: float = car.rotation.y
	await _sim(0.9, 0.0, 0.0, 0.8, 1.0)
	print("DRIFT handbrake: dyaw=", snappedf(car.rotation.y - yaw1, 0.01), " speed=", snappedf(car.speed_kmh, 0.1), " skid=", snappedf(car.skid_level, 0.01), " upright=", snappedf(car.global_basis.y.y, 0.01), " y=", snappedf(car.global_position.y, 0.01))
	await _sim(1.5, 0.0, 0.0, 0.0)
	print("DRIFT recover: speed=", snappedf(car.speed_kmh, 0.1), " upright=", snappedf(car.global_basis.y.y, 0.01), " yaw_rate=", snappedf(car.yaw_rate, 0.01))

func _test_launch_and_reverse() -> void:
	await _reset()
	# hard launch with TCS on
	var t := 0.0
	var max_slip := 0.0
	while t < 2.5:
		car.in_throttle = 1.0
		await get_tree().physics_frame
		t += 1.0 / 60.0
		max_slip = maxf(max_slip, absf(car.wheels[2].slip_ratio))
	print("LAUNCH 2.5s TCS on: v=", snappedf(car.speed_kmh, 0.1), " km/h, max_rear_slip=", snappedf(max_slip, 0.01), " x_drift=", snappedf(car.global_position.x, 0.01))
	# stop, then reverse via brake at standstill (auto)
	await _reset()
	await _sim(0.3, 0.0, 1.0, 0.0)
	print("REVERSE select: gear=", car.gear, " v=", snappedf(car.v_fwd, 0.1))
	await _sim(2.0, 1.0, 0.0, 0.0)
	print("REVERSE drive: gear=", car.gear, " v_fwd=", snappedf(car.v_fwd, 0.1), " m/s speed=", snappedf(car.speed_kmh, 0.1), " rpm=", snappedf(car.engine_rpm, 1.0))
	# stop, then switch back to forward
	var ts := 0.0
	while absf(car.v_fwd) > 0.4 and ts < 4.0:
		car.in_throttle = 0.0
		car.in_brake = 1.0
		await get_tree().physics_frame
		ts += 1.0 / 60.0
	await _sim(0.4, 0.0, 0.0, 0.0)
	await _sim(1.5, 1.0, 0.0, 0.0)
	print("REVERSE->FWD: gear=", car.gear, " v_fwd=", snappedf(car.v_fwd, 0.1))
