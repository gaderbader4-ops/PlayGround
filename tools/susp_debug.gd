extends Node3D
var car: VehicleController
func _ready() -> void:
	var fb := StaticBody3D.new(); fb.collision_layer = 1
	var cs := CollisionShape3D.new(); var box := BoxShape3D.new(); box.size = Vector3(4000, 2, 4000); cs.shape = box; cs.position.y = -1.0
	fb.add_child(cs); add_child(fb)
	var data: CarData = CarCatalog.load_car("falcon_s")
	car = VehicleController.new(); car.configure(data, false); add_child(car)
	car.place_at(Vector3.ZERO, 0.0)
	for f in 30:
		await get_tree().physics_frame
		if f < 12 or f % 6 == 0:
			print("f=", f, " vf=", snappedf(car.v_fwd, 0.001), " vs=", snappedf(car.v_side, 0.001), " wr=", snappedf(car.yaw_rate, 0.001), " om=", snappedf(car.wheels[0].omega, 0.01), "/", snappedf(car.wheels[2].omega, 0.01), " Fz=", snappedf(car.wheels[0].Fz, 1), "/", snappedf(car.wheels[1].Fz, 1), " Fx=", snappedf(car.wheels[0].Fx, 1), "/", snappedf(car.wheels[1].Fx, 1), " Fy=", snappedf(car.wheels[0].Fy, 1), "/", snappedf(car.wheels[1].Fy, 1), " roll=", snappedf(car.global_basis.x.y, 0.0001))
	print("pos=", car.global_position, " basis_x=", car.global_basis.x, " basis_y=", car.global_basis.y, " angv=", car.angular_velocity, " linv=", car.linear_velocity)
	for i in 4:
		var w = car.wheels[i]
		print(i, " anchor=", car.global_transform * w.anchor, " contact=", w.contact, " cp=", w.contact_point, " comp=", w.compression, " Fz=", w.Fz, " arb=", w.arb_force, " latv=", w.lat_vel, " Fy=", w.Fy, " Fx=", w.Fx)
	print("com=", car.center_of_mass, " mode=", car.center_of_mass_mode, " wheel_inertia=", car.car.wheel_inertia)
	get_tree().quit()
