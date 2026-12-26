extends Node3D
var car: VehicleController
func _ready() -> void:
	var fb := StaticBody3D.new(); fb.collision_layer = 1
	var cs := CollisionShape3D.new(); var box := BoxShape3D.new(); box.size = Vector3(8000, 2, 8000); cs.shape = box; cs.position.y = -1.0
	fb.add_child(cs); add_child(fb)
	var data: CarData = CarCatalog.load_car("falcon_s")
	car = VehicleController.new(); car.configure(data, false); add_child(car)
	for abs_on in [true, false]:
		GameSettings.abs_enabled = abs_on
		car.place_at(Vector3.ZERO, 0.0)
		for f in 30: await get_tree().physics_frame
		var t := 0.0
		while car.speed_kmh < 100.0 and t < 15.0:
			car.in_throttle = 1.0; await get_tree().physics_frame; t += 1.0/60.0
		car.in_throttle = 0.0
		await get_tree().physics_frame
		await get_tree().physics_frame
		var p0 := car.global_position
		var tb := 0.0
		var n := 0
		var locked := 0
		print("=== abs=", abs_on, " v_start=", snappedf(car.speed_kmh, 0.1))
		while car.speed_ms > 0.5 and tb < 10.0:
			car.in_brake = 1.0; await get_tree().physics_frame; tb += 1.0/60.0; n += 1
			if car.wheels[0].locked: locked += 1
			if n % 20 == 0:
				var w = car.wheels[0]; var r = car.wheels[2]
				print("tb=%.2f v=%.1f d=%.1f kFL=%.2f brkFL=%.0f FxFL=%.0f kRL=%.2f FxRL=%.0f FzF=%.0f FzR=%.0f aL=%.1f" % [tb, car.speed_kmh, p0.distance_to(car.global_position), w.slip_ratio, w.brake_torque, w.Fx, r.slip_ratio, r.Fx, w.Fz, r.Fz, car.accel_long])
		print("DIST=", snappedf(p0.distance_to(car.global_position), 0.01), " time=", snappedf(tb, 0.01), " lockedFL=", locked)
	get_tree().quit()
