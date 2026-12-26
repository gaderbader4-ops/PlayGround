class_name VehicleController
extends RigidBody3D
## Sim-cade vehicle: raycast suspension + Pacejka tire model + full drivetrain.
## The RigidBody3D origin IS the centre of mass. All wheel anchors are stored
## relative to it. Forward is local -Z, right is local +X, up is local +Y.

signal crashed(strength: float)

const RHO := 1.225
const WHEEL_COUNT := 4
const WHEEL_FL := 0
const WHEEL_FR := 1
const WHEEL_RL := 2
const WHEEL_RR := 3

class Wheel:
	var is_front: bool = false
	var side: float = -1.0
	var axle_x: float = 0.0
	var axle_z: float = 0.0
	var anchor: Vector3 = Vector3.ZERO
	var rest_len: float = 0.3
	var stiffness: float = 40000.0
	var damping: float = 4000.0
	var arb: float = 0.0
	var arb_force: float = 0.0
	var static_comp: float = 0.08
	var static_load: float = 3500.0
	var grip: float = 1.2
	var contact: bool = false
	var contact_point: Vector3 = Vector3.ZERO
	var contact_normal: Vector3 = Vector3.UP
	var compression: float = 0.0
	var compression_vel: float = 0.0
	var Fz: float = 0.0
	var Fx: float = 0.0
	var Fy: float = 0.0
	var slip_ratio: float = 0.0
	var slip_angle: float = 0.0
	var omega: float = 0.0
	var spin_angle: float = 0.0
	var steer: float = 0.0
	var drive_torque: float = 0.0
	var brake_torque: float = 0.0
	var surface: String = "asphalt"
	var surface_grip: float = 1.0
	var lat_vel: float = 0.0
	var long_vel: float = 0.0
	var locked: bool = false

var car: CarData
var is_player: bool = false
var wheels: Array[Wheel] = []
var wheel_pivots: Array[Node3D] = []
var wheel_spins: Array[Node3D] = []
var visual_root: Node3D
var tail_mat: StandardMaterial3D
var head_spots: Array[SpotLight3D] = []
var driver_eye: Vector3 = Vector3(-0.36, 1.06, 0.12)
var car_length: float = 4.2

# origin offsets relative to the model (ground-space, wheelbase centre at z=0)
var com_z: float = 0.0
var cg_height: float = 0.45

# --- control inputs (targets). AI or player code writes these.
var in_throttle: float = 0.0
var in_brake: float = 0.0
var in_steer: float = 0.0
var in_handbrake: float = 0.0

# --- smoothed state
var throttle: float = 0.0
var brake: float = 0.0
var steer_state: float = 0.0
var handbrake: float = 0.0
var steer_delta: float = 0.0

# --- drivetrain state
var gear: int = 1
var pending_gear: int = 99
var shift_timer: float = 0.0
var engine_rpm: float = 900.0
var engine_out_torque: float = 0.0
var rev_cut: bool = false
var tcs_active: bool = false

# --- telemetry
var v_fwd: float = 0.0
var v_side: float = 0.0
var speed_ms: float = 0.0
var speed_kmh: float = 0.0
var accel_long: float = 0.0
var accel_lat: float = 0.0
var skid_level: float = 0.0
var yaw_rate: float = 0.0
var surface_name: String = "asphalt"
var airborne: bool = false
var _prev_speed: float = 0.0
var _prev_vf: float = 0.0
var _prev_vs: float = 0.0
var _configured: bool = false
var _exclude: Array[RID] = []
var _shift_up_req: bool = false
var _shift_down_req: bool = false
var _shift_lock: float = 0.0
var _crash_cooldown: float = 0.0

# ==================================================================== setup
func configure(car_data: CarData, player_controlled: bool, model_parent: Node3D = null) -> void:
	car = car_data
	is_player = player_controlled
	mass = car.mass
	center_of_mass_mode = RigidBody3D.CENTER_OF_MASS_MODE_CUSTOM
	center_of_mass = Vector3.ZERO
	collision_layer = 2
	collision_mask = 1 | 2
	continuous_cd = true
	linear_damp_mode = RigidBody3D.DAMP_MODE_REPLACE
	linear_damp = 0.0   # aero drag is modelled explicitly; Godot's default 0.1 would cap top speed
	angular_damp_mode = RigidBody3D.DAMP_MODE_REPLACE
	angular_damp = 0.12
	can_sleep = false
	cg_height = car.cg_height
	com_z = car.front_axle_z + (car.rear_axle_z - car.front_axle_z) * car.front_weight_distribution

	# visual + collision master node (created by builder in ground space)
	var ground_center := model_parent
	if ground_center == null:
		ground_center = Node3D.new()
		ground_center.position = Vector3(0, 0, 0)
	var info: Dictionary = CarVisualBuilder.build(car, ground_center)
	visual_root = Node3D.new()
	visual_root.name = "Visual"
	visual_root.position = Vector3(0, -cg_height, -com_z)
	add_child(visual_root)
	visual_root.add_child(ground_center)
	ground_center.position = Vector3.ZERO
	tail_mat = info["tail_mat"]
	for w in info["wheels"]:
		wheel_pivots.append(w["pivot"])
		wheel_spins.append(w["spin"])
	for s in info["head_spots"]:
		head_spots.append(s)
	driver_eye = info["driver_eye"]
	car_length = float(info["car_length"])

	# collision box (offset from CoM)
	var body := CollisionShape3D.new()
	var box := BoxShape3D.new()
	box.size = Vector3(float(info["col_w"]), float(info["col_h"]), float(info["col_len"]))
	body.shape = box
	body.position = Vector3(0, float(info["col_center_y"]) - cg_height, -com_z)
	add_child(body)

	# wheels
	var g: float = 9.81
	var zf: float = car.front_axle_z - com_z
	var zr: float = car.rear_axle_z - com_z
	var defs := [
		[true, -1.0, -car.track_width * 0.5, zf, car.stiffness_front, car.damping_front, car.arb_front, car.grip_front],
		[true, 1.0, car.track_width * 0.5, zf, car.stiffness_front, car.damping_front, car.arb_front, car.grip_front],
		[false, -1.0, -car.track_width * 0.5, zr, car.stiffness_rear, car.damping_rear, car.arb_rear, car.grip_rear],
		[false, 1.0, car.track_width * 0.5, zr, car.stiffness_rear, car.damping_rear, car.arb_rear, car.grip_rear],
	]
	wheels.clear()
	for i in 4:
		var d: Array = defs[i]
		var w := Wheel.new()
		w.is_front = d[0]
		w.side = d[1]
		w.axle_x = d[2]
		w.axle_z = d[3]
		w.rest_len = car.rest_length
		w.stiffness = d[4]
		w.damping = d[5]
		w.arb = d[6]
		w.grip = d[7]
		var share: float = car.front_weight_distribution if w.is_front else (1.0 - car.front_weight_distribution)
		w.static_load = car.mass * g * share * 0.5
		w.static_comp = w.static_load / w.stiffness
		w.static_comp = minf(w.static_comp, w.rest_len * 0.72)
		w.anchor = Vector3(w.axle_x, car.wheel_radius + w.rest_len - w.static_comp - cg_height, w.axle_z)
		w.compression = w.static_comp
		wheels.append(w)

	engine_rpm = car.idle_rpm
	gear = 1
	_exclude = [get_rid()]
	_configured = true

func place_at(ground_pos: Vector3, yaw: float) -> void:
	var b := Basis(Vector3.UP, yaw)
	global_transform = Transform3D(b, ground_pos + Vector3(0, cg_height + 0.03, 0))
	linear_velocity = Vector3.ZERO
	angular_velocity = Vector3.ZERO
	gear = 1
	pending_gear = 99
	shift_timer = 0.0
	engine_rpm = car.idle_rpm
	engine_out_torque = 0.0
	throttle = 0.0
	brake = 0.0
	steer_state = 0.0
	steer_delta = 0.0
	handbrake = 0.0
	in_throttle = 0.0
	in_brake = 0.0
	in_steer = 0.0
	in_handbrake = 0.0
	v_fwd = 0.0
	v_side = 0.0
	_prev_speed = 0.0
	_prev_vf = 0.0
	_prev_vs = 0.0
	for w in wheels:
		w.omega = 0.0
		w.compression = w.static_comp
		w.contact = false
		w.Fz = 0.0
		w.arb_force = 0.0
		w.omega = 0.0
	reset_physics_interpolation()

func set_headlights(on: bool) -> void:
	for s in head_spots:
		s.visible = on
		s.light_energy = 2.6 if on else 0.0

func is_manual() -> bool:
	return is_player and GameSettings.transmission_mode == 1

# ==================================================================== inputs
func _update_inputs(dt: float) -> void:
	if is_player:
		if GameState.can_drive():
			var k_steer: float = Input.get_axis("steer_right", "steer_left")
			var joy_steer: float = -Input.get_joy_axis(0, JOY_AXIS_LEFT_X)
			in_steer = clampf(k_steer + joy_steer, -1.0, 1.0)
			if absf(in_steer) < 0.08:
				in_steer = 0.0
			in_throttle = clampf(maxf(Input.get_action_strength("throttle"), Input.get_joy_axis(0, JOY_AXIS_TRIGGER_RIGHT)), 0.0, 1.0)
			in_brake = clampf(maxf(Input.get_action_strength("brake"), Input.get_joy_axis(0, JOY_AXIS_TRIGGER_LEFT)), 0.0, 1.0)
			in_handbrake = Input.get_action_strength("handbrake")
			if Input.is_action_just_pressed("shift_up"):
				_shift_up_req = true
			if Input.is_action_just_pressed("shift_down"):
				_shift_down_req = true
		else:
			in_steer = 0.0
			in_throttle = 0.0
			in_handbrake = 0.0
			# hold the car when a menu is open
			if absf(v_fwd) > 1.2 or absf(v_side) > 1.2:
				in_brake = 0.55
			else:
				in_brake = 0.0
				in_handbrake = 1.0
	# arcade auto-gearbox pedal logic: while in reverse, S drives back and W brakes
	if is_player and not is_manual() and gear == -1 and v_fwd < 0.2:
		if in_brake > 0.05 and in_throttle < 0.05:
			in_throttle = in_brake
			in_brake = 0.0
	# smoothing (pedal travel time)
	throttle = move_toward(throttle, in_throttle, dt * 6.5)
	brake = move_toward(brake, in_brake, dt * 9.0)
	handbrake = move_toward(handbrake, in_handbrake, dt * 12.0)
	var rate: float = car.steer_rate if absf(in_steer) > absf(steer_state) and signf(in_steer) == signf(steer_state) or steer_state == 0.0 else car.steer_return_rate
	if in_steer == 0.0 or signf(in_steer) != signf(steer_state):
		rate = car.steer_return_rate if in_steer == 0.0 else car.steer_rate
	steer_state = move_toward(steer_state, in_steer, dt * rate)
	if in_handbrake == 0.0 and handbrake > 0.0:
		pass

# ==================================================================== main step
func _physics_process(dt: float) -> void:
	if not _configured:
		return
	_update_inputs(dt)
	_crash_cooldown = maxf(0.0, _crash_cooldown - dt)

	var xf := global_transform
	var up: Vector3 = xf.basis.y.normalized()
	var fwd: Vector3 = (-xf.basis.z).normalized()
	var right: Vector3 = xf.basis.x.normalized()
	var origin: Vector3 = global_position
	var lin_v: Vector3 = linear_velocity
	var ang_v: Vector3 = angular_velocity
	v_fwd = lin_v.dot(fwd)
	v_side = lin_v.dot(right)
	speed_ms = lin_v.length()
	speed_kmh = speed_ms * 3.6
	yaw_rate = ang_v.dot(up)

	if _prev_speed - speed_ms > 5.5 and _prev_speed > 8.0 and brake < 0.6 and _crash_cooldown <= 0.0:
		var strength: float = _prev_speed - speed_ms
		_crash_cooldown = 0.4
		crashed.emit(strength)
		EventBus.car_impact.emit(strength)

	# ---- steering geometry
	var speed_ratio: float = clampf(absf(v_fwd) / car.steer_speed_ref, 0.0, 1.0)
	var max_angle: float = lerpf(car.max_steer_low_rad(), car.max_steer_high_rad(), pow(speed_ratio, 0.62))
	var base_delta: float = steer_state * max_angle
	if not _assist_steer_disabled() and absf(v_fwd) > 3.0:
		var beta: float = atan2(v_side, absf(v_fwd) + 0.4)
		var counter: float = clampf(-beta * 0.9, -0.5, 0.5)
		base_delta += counter * smoothstep(0.035, 0.22, absf(beta))
	steer_delta = base_delta
	var ack: float = car.ackermann * 0.17
	var sgn_steer: float = signf(base_delta)
	wheels[WHEEL_FL].steer = base_delta * (1.0 + ack * sgn_steer)
	wheels[WHEEL_FR].steer = base_delta * (1.0 - ack * sgn_steer)
	wheels[WHEEL_RL].steer = 0.0
	wheels[WHEEL_RR].steer = 0.0

	# ---- drivetrain (uses wheel speeds from the previous step)
	_update_drivetrain(dt)
	var drive: Array[float] = _compute_wheel_drive(dt)
	for i in 4:
		wheels[i].drive_torque = drive[i]

	# ---- suspension raycasts
	_suspension_step(xf, up, origin, lin_v, ang_v)

	# ---- tires, brakes, wheel spin
	_tire_step(dt, up, fwd, right, origin, lin_v, ang_v)

	# ---- aerodynamics
	var v2: float = speed_ms * speed_ms
	if speed_ms > 0.1:
		apply_central_force(-lin_v * (0.5 * RHO * car.drag_area * speed_ms))
	if v2 > 0.01:
		var y_front: float = car.front_axle_z - com_z
		var y_rear: float = car.rear_axle_z - com_z
		var p_front: Vector3 = origin + xf.basis * Vector3(0, -cg_height * 0.4, y_front)
		var p_rear: Vector3 = origin + xf.basis * Vector3(0, -cg_height * 0.4, y_rear)
		apply_force(-up * (0.5 * RHO * car.downforce_front * v2), p_front - origin)
		apply_force(-up * (0.5 * RHO * car.downforce_rear * v2), p_rear - origin)

	# ---- telemetry
	var a_long: float = (v_fwd - _prev_vf) / maxf(dt, 0.0001)
	var a_lat: float = (v_side - _prev_vs) / maxf(dt, 0.0001)
	accel_long = lerpf(accel_long, a_long, clampf(dt * 8.0, 0.0, 1.0))
	accel_lat = lerpf(accel_lat, a_lat, clampf(dt * 8.0, 0.0, 1.0))
	_prev_vf = v_fwd
	_prev_vs = v_side
	_prev_speed = speed_ms

	_update_visuals(dt)

func _assist_steer_disabled() -> bool:
	return not GameSettings.steer_assist or not is_player

# ==================================================================== suspension
func _suspension_step(xf: Transform3D, up: Vector3, origin: Vector3, lin_v: Vector3, ang_v: Vector3) -> void:
	var space: PhysicsDirectSpaceState3D = get_world_3d().direct_space_state
	var grounded_count: int = 0
	surface_name = "offroad"
	var worst_surface: String = "offroad"
	for i in 4:
		var w: Wheel = wheels[i]
		w.contact = false
		w.Fz = 0.0
		w.arb_force = 0.0
		w.compression = 0.0
		w.compression_vel = 0.0
		var anchor: Vector3 = xf * w.anchor
		var ray_len: float = w.rest_len + car.wheel_radius
		var q := PhysicsRayQueryParameters3D.create(anchor, anchor - up * ray_len, 1, _exclude)
		q.collide_with_areas = false
		q.collide_with_bodies = true
		var hit: Dictionary = space.intersect_ray(q)
		if hit.is_empty():
			continue
		var hit_pos: Vector3 = hit["position"]
		var n: Vector3 = hit["normal"]
		n = n.normalized()
		if n.dot(up) < 0.25:
			continue
		var d: float = (anchor - hit_pos).dot(up)
		var comp: float = w.rest_len + car.wheel_radius - d
		if comp <= 0.0:
			continue
		var collider = hit["collider"]
		if collider != null and collider.has_meta("grip"):
			w.surface_grip = float(collider.get_meta("grip"))
			w.surface = str(collider.get_meta("surface", "asphalt"))
		elif GameState.world != null and GameState.world.has_method("surface_at"):
			var surf: Dictionary = GameState.world.surface_at(hit_pos)
			w.surface_grip = float(surf.get("grip", car.offroad_grip))
			w.surface = str(surf.get("surface", "offroad"))
		else:
			w.surface_grip = car.offroad_grip
			w.surface = "offroad"
		w.contact = true
		w.contact_point = hit_pos
		w.contact_normal = n
		w.compression = minf(comp, w.rest_len + 0.18)
		var v_point: Vector3 = lin_v + ang_v.cross(hit_pos - origin)
		var comp_vel: float = -v_point.dot(up)
		w.compression_vel = comp_vel
		var vclamp: float = clampf(comp_vel, -4.5, 4.5)
		var f_spring: float = w.stiffness * w.compression
		var f_damp: float = w.damping * vclamp if vclamp >= 0.0 else w.damping * car.damper_rebound_ratio * vclamp
		var bump_start: float = w.rest_len * car.bump_stop_start
		var f_bump: float = 0.0
		if w.compression > bump_start:
			f_bump = car.bump_stop_stiffness * (w.compression - bump_start)
		var excess: float = w.compression - w.rest_len
		if excess > 0.0:
			f_spring += excess * w.stiffness * 7.0
		w.Fz = maxf(0.0, f_spring + f_damp + f_bump)
		grounded_count += 1
		if w.surface == "asphalt":
			worst_surface = "asphalt"
		elif worst_surface != "asphalt" and surface_name == "offroad":
			surface_name = w.surface

	airborne = grounded_count == 0
	if grounded_count > 0:
		if worst_surface == "asphalt":
			surface_name = "asphalt"
		else:
			surface_name = wheels[0].surface if wheels[0].contact else wheels[2].surface

	# anti-roll bars (pair FL-FR and RL-RR)
	for pair in [[WHEEL_FL, WHEEL_FR], [WHEEL_RL, WHEEL_RR]]:
		var a: Wheel = wheels[pair[0]]
		var b: Wheel = wheels[pair[1]]
		var diff: float = a.compression - b.compression
		var f_arb: float = clampf(a.arb * diff, -7000.0, 7000.0)
		a.arb_force = f_arb
		b.arb_force = -f_arb

	for i in 4:
		var w2: Wheel = wheels[i]
		if not w2.contact:
			continue
		var load: float = maxf(0.0, w2.Fz + w2.arb_force)
		w2.Fz = load
		if load > 0.0:
			apply_force(w2.contact_normal * load, w2.contact_point - origin)

# ==================================================================== tires
func _tire_step(dt: float, up: Vector3, fwd: Vector3, right: Vector3, origin: Vector3, lin_v: Vector3, ang_v: Vector3) -> void:
	var service_total: float = car.brake_torque_total * brake
	var esc_brakes: Array[float] = _compute_esc_brakes(up, fwd, right, lin_v, v_fwd)
	var skid: float = 0.0
	var front_share: float = 0.5
	for i in 4:
		var w: Wheel = wheels[i]
		if not w.contact or w.Fz <= 0.01:
			w.slip_ratio = 0.0
			w.slip_angle = 0.0
			w.Fx = 0.0
			w.Fy = 0.0
			w.locked = false
			var air_net: float = w.drive_torque - w.omega * 0.6
			w.omega = clampf(w.omega + air_net * dt / car.wheel_inertia, -260.0, 260.0)
			w.spin_angle += w.omega * dt
			continue

		var wfwd: Vector3 = Basis(up, w.steer) * fwd
		var wright: Vector3 = Basis(up, w.steer) * right
		var v_contact: Vector3 = lin_v + ang_v.cross(w.contact_point - origin)
		var vx: float = v_contact.dot(wfwd)
		var vy: float = v_contact.dot(wright)
		w.long_vel = vx
		w.lat_vel = vy
		var kappa: float = clampf((w.omega * car.wheel_radius - vx) / maxf(absf(vx), 5.5), -3.0, 3.0)
		var alpha: float = clampf(atan2(vy, maxf(absf(vx), 5.5)), -1.3, 1.3)
		w.slip_ratio = kappa
		w.slip_angle = alpha

		var load_factor: float = clampf(1.0 - car.load_sensitivity * (w.Fz / maxf(w.static_load, 1.0) - 1.0), 0.55, 1.22)
		var mu: float = w.grip * w.surface_grip * load_factor
		var fx_pure: float = mu * w.Fz * _mf(kappa, car.tire_B, car.tire_C, car.tire_E)
		var fy_pure: float = -mu * w.Fz * _mf(alpha, car.tire_B * 1.08, car.tire_C, car.tire_E)
		# friction circle (combined slip)
		var fmax: float = mu * w.Fz
		var mag: float = sqrt(fx_pure * fx_pure + fy_pure * fy_pure)
		var circle_sc: float = 1.0
		if mag > fmax and mag > 0.0001:
			circle_sc = fmax / mag
			fx_pure *= circle_sc
			fy_pure *= circle_sc
		w.Fx = fx_pure
		w.Fy = fy_pure
		apply_force(wfwd * fx_pure + wright * fy_pure, w.contact_point - origin)

		# ---- brakes
		var service: float = service_total * (car.brake_bias if w.is_front else (1.0 - car.brake_bias)) * 0.5
		var hb: float = 0.0
		if not w.is_front:
			hb = car.handbrake_torque * handbrake
		var brake_t: float = service + esc_brakes[i] + hb
		# ABS: when the wheel slips past the target ratio, cap brake torque at
		# the equilibrium torque for the peak-grip slip, scaled down smoothly.
		if GameSettings.abs_enabled and brake > 0.05 and service > 0.0 and absf(vx) > 6.0 and hb < 1.0:
			var sgn_v: float = signf(vx)
			var k_signed: float = kappa * sgn_v
			var excess: float = -k_signed - car.abs_target_slip
			if excess > 0.0:
				var hold: float = mu * w.Fz * _mf(car.abs_target_slip, car.tire_B, car.tire_C, car.tire_E) * car.wheel_radius
				var abs_t: float = hold * clampf(1.0 - excess * 6.0, 0.15, 1.0)
				brake_t = minf(brake_t, abs_t)
		w.brake_torque = brake_t

		# ---- wheel spin ODE  (I_eff * dω/dt = T_drive - Fx*R - T_roll - T_brake)
		# Driven wheels carry reflected engine/flywheel inertia through the gearing:
		# I_engine * (ratio * final)^2, shared by the driven wheels. This is what
		# keeps launch and wheelspin physically smooth (and numerically stable).
		var inertia: float = car.wheel_inertia
		if _is_driven(i):
			var tr: float = _total_ratio()
			var n_driven: float = 4.0 if car.drivetrain == 2 else 2.0
			inertia += car.engine_inertia * tr * tr * car.drivetrain_efficiency / n_driven
		# The tire force is linearised around the current slip (implicit Euler):
		#   I (ω1-ω0)/dt = T - R·(Fx0 + K·(ω1-ω0)),  K = dFx/dω
		# => ω1 = ω0 + T_net / (I/dt + R·K).  This damps stiff tire slip stiffness
		# and keeps every wheel stable at 60 Hz even at walking pace.
		var dk_domega: float = car.wheel_radius / maxf(absf(vx), 5.5)
		var slope: float = mu * w.Fz * _mf_slope(kappa, car.tire_B, car.tire_C, car.tire_E) * circle_sc
		var k_omega: float = maxf(slope, 0.0) * dk_domega
		var roll_t: float = car.rolling_resistance * w.Fz * car.wheel_radius * tanh(w.omega * 4.0)
		var net: float = w.drive_torque - fx_pure * car.wheel_radius - roll_t
		var omega_next: float = w.omega + net / (inertia / dt + car.wheel_radius * k_omega)
		if brake_t > 0.01:
			var dw: float = brake_t * dt / inertia
			if absf(omega_next) <= dw:
				omega_next = 0.0
			else:
				omega_next -= signf(omega_next) * dw
		w.omega = clampf(omega_next, -300.0, 300.0)
		w.locked = brake_t > 0.01 and absf(w.omega) < 0.08 and absf(vx) > 1.2
		w.spin_angle += w.omega * dt
		if w.spin_angle > TAU:
			w.spin_angle -= TAU
		if w.spin_angle < -TAU:
			w.spin_angle += TAU

		# skid intensity for fx/audio
		if absf(vx) > 1.5 or absf(vy) > 1.5:
			var s_long: float = maxf(0.0, absf(kappa) - 0.24) * 1.8
			var s_lat: float = maxf(0.0, absf(alpha) - 0.16) * 2.6
			skid = maxf(skid, maxf(s_long, s_lat))
	skid_level = lerpf(skid_level, clampf(skid, 0.0, 1.0), clampf(dt * 12.0, 0.0, 1.0))

func _compute_esc_brakes(up: Vector3, fwd: Vector3, right: Vector3, lin_v: Vector3, vf: float) -> Array[float]:
	var extra: Array[float] = [0.0, 0.0, 0.0, 0.0]
	if not GameSettings.esc_enabled:
		return extra
	if absf(vf) < 4.5 or airborne:
		return extra
	var max_lat: float = 9.2
	var desired: float = vf * tan(steer_delta) / maxf(car.wheelbase, 1.5)
	var cap: float = max_lat / maxf(absf(vf), 1.0)
	desired = clampf(desired, -cap, cap)
	var err: float = yaw_rate - desired
	if absf(err) < 0.10:
		return extra
	var amount: float = clampf((absf(err) - 0.10) * 0.9, 0.0, 1.0) * car.brake_torque_total * 0.62
	var same_dir: bool = signf(err) == signf(steer_delta) and absf(steer_delta) > 0.02
	if same_dir:
		# oversteer: brake the outer front wheel
		var idx: int = WHEEL_FR if err > 0.0 else WHEEL_FL
		extra[idx] = amount
		extra[WHEEL_RR if err > 0.0 else WHEEL_RL] = amount * 0.25
	else:
		# understeer: brake the inner rear wheel
		var idx2: int = WHEEL_RL if err < 0.0 else WHEEL_RR
		extra[idx2] = amount
	return extra

static func _mf(slip: float, b: float, c: float, e: float) -> float:
	var bs: float = b * slip
	return sin(c * atan(bs - e * (bs - atan(bs))))

## d(MF)/d(slip) — used to linearise the wheel spin equation.
static func _mf_slope(slip: float, b: float, c: float, e: float) -> float:
	var bs: float = b * slip
	var inner: float = bs - e * (bs - atan(bs))
	var u: float = (1.0 / (1.0 + bs * bs))
	return cos(c * atan(inner)) * c / (1.0 + inner * inner) * (b - e * (b - b * u))

# ==================================================================== drivetrain
func _total_ratio() -> float:
	if gear == 0:
		return 0.0
	if gear < 0:
		return car.reverse_ratio * car.final_drive
	if gear > car.gear_ratios.size():
		return car.gear_ratios[car.gear_ratios.size() - 1] * car.final_drive
	return car.gear_ratios[gear - 1] * car.final_drive

func _driven_omega() -> float:
	match car.drivetrain:
		1:
			return (wheels[WHEEL_FL].omega + wheels[WHEEL_FR].omega) * 0.5
		2:
			return (wheels[WHEEL_FL].omega + wheels[WHEEL_FR].omega + wheels[WHEEL_RL].omega + wheels[WHEEL_RR].omega) * 0.25
		_:
			return (wheels[WHEEL_RL].omega + wheels[WHEEL_RR].omega) * 0.5

func _is_driven(i: int) -> bool:
	match car.drivetrain:
		1: return i < 2
		2: return true
		_: return i >= 2

func _start_shift(new_gear: int, time_scale: float = 1.0) -> void:
	pending_gear = new_gear
	var t: float = car.shift_time * time_scale
	if throttle > 0.7:
		t *= 0.72
	shift_timer = maxf(t, 0.08)

func _update_drivetrain(dt: float) -> void:
	var manual: bool = is_manual()
	# process shift completion
	if shift_timer > 0.0:
		shift_timer -= dt
		if shift_timer <= 0.0:
			shift_timer = 0.0
			if pending_gear != 99:
				gear = pending_gear
				pending_gear = 99
				_shift_lock = 0.0 if manual else 0.55
	_shift_lock = maxf(0.0, _shift_lock - dt)

	# manual requests
	if manual and shift_timer <= 0.0:
		if _shift_up_req:
			if gear < 0 or gear == 0:
				_start_shift(1)
			elif gear < car.gear_ratios.size():
				_start_shift(gear + 1)
		elif _shift_down_req:
			if gear > 1:
				_start_shift(gear - 1)
			elif gear == 1 and absf(v_fwd) < 2.2:
				_start_shift(-1, 1.5)
	_shift_up_req = false
	_shift_down_req = false

	var total_ratio: float = _total_ratio()
	var shifting: bool = shift_timer > 0.0
	var drv_omega: float = _driven_omega()
	var wheel_rpm: float = absf(drv_omega) * total_ratio * 9.549296586
	var in_gear: bool = gear != 0
	var launch_rpm: float = car.launch_rpm
	var slipping: bool = false

	if not in_gear or shifting:
		slipping = true
		var free_target: float = car.idle_rpm + throttle * (car.redline_rpm * 0.82 - car.idle_rpm)
		engine_rpm = move_toward(engine_rpm, free_target, dt * 15000.0)
		if shifting and engine_rpm > wheel_rpm:
			engine_rpm = move_toward(engine_rpm, maxf(wheel_rpm, car.idle_rpm), dt * 11000.0)
	else:
		var rpm_target: float = car.idle_rpm
		if wheel_rpm >= launch_rpm:
			slipping = false
			rpm_target = clampf(wheel_rpm, car.idle_rpm, car.max_rpm)
		else:
			slipping = true
			rpm_target = maxf(car.idle_rpm, lerpf(car.idle_rpm, launch_rpm, clampf(throttle * 1.15, 0.0, 1.0)))
			rpm_target = maxf(rpm_target, wheel_rpm)
		# engine + clutch inertia: rev up quickly, fall back a bit slower
		var rate_rpm: float = 24000.0 if rpm_target > engine_rpm else 18000.0
		engine_rpm = move_toward(engine_rpm, rpm_target, dt * rate_rpm)
	engine_rpm = clampf(engine_rpm, car.idle_rpm, car.max_rpm)

	# automatic gear selection: speed thresholds from the gear ratios
	# (v = rpm * 2π/60 / (ratio * final) * wheel_radius), with hysteresis.
	if not manual and shift_timer <= 0.0 and _shift_lock <= 0.0:
		if gear == 1 and brake > 0.45 and throttle < 0.08 and v_fwd < 0.35:
			_start_shift(-1, 1.0)
		elif gear == -1:
			if throttle > 0.2 and v_fwd > -0.25:
				_start_shift(1, 1.0)
		elif gear >= 1:
			var v_abs: float = absf(v_fwd)
			var r_cur: float = car.gear_ratios[gear - 1]
			var gear_denom: float = r_cur * car.final_drive
			var v_up: float = car.auto_up_rpm * TAU / 60.0 / gear_denom * car.wheel_radius
			var down_base: float = car.auto_down_rpm
			if throttle > 0.75:
				down_base *= 1.32
			elif throttle > 0.45:
				down_base *= 1.10
			var v_down: float = down_base * TAU / 60.0 / gear_denom * car.wheel_radius
			if gear < car.gear_ratios.size() and v_abs > v_up:
				_start_shift(gear + 1, 1.0)
			elif gear > 1 and v_abs < v_down:
				_start_shift(gear - 1, 0.8)
	shifting = shift_timer > 0.0

	# engine torque
	var t_q: float = car.engine_torque_at(engine_rpm) * throttle
	rev_cut = false
	if engine_rpm >= car.redline_rpm and car.rev_limit_hard:
		t_q = 0.0
		rev_cut = true
	t_q -= car.engine_braking_torque * (0.25 + 0.75 * engine_rpm / car.max_rpm) * (1.0 - throttle)

	# traction control (torque cut)
	tcs_active = false
	if GameSettings.tcs_enabled and throttle > 0.05 and t_q > 0.0 and in_gear and not shifting:
		var dir_sign: float = -1.0 if gear < 0 else 1.0
		var slip_max: float = 0.0
		for i in 4:
			if _is_driven(i) and wheels[i].contact:
				slip_max = maxf(slip_max, wheels[i].slip_ratio * dir_sign)
		if slip_max > 0.14:
			var cut: float = clampf(1.0 - (slip_max - 0.14) * 3.2, 0.16, 1.0)
			t_q *= cut
			tcs_active = true

	if not in_gear or shifting:
		engine_out_torque = 0.0
	elif slipping:
		engine_out_torque = maxf(t_q, 0.0)
	else:
		engine_out_torque = t_q

func _compute_wheel_drive(_dt: float) -> Array[float]:
	var out: Array[float] = [0.0, 0.0, 0.0, 0.0]
	if gear == 0 or shift_timer > 0.0 or absf(engine_out_torque) < 0.0001:
		return out
	var total_ratio: float = _total_ratio()
	var dir_sign: float = -1.0 if gear < 0 else 1.0
	var eff: float = car.drivetrain_efficiency if engine_out_torque > 0.0 else 1.0
	var total: float = engine_out_torque * dir_sign * total_ratio * eff
	var front_share: float = 0.0
	match car.drivetrain:
		1: front_share = 1.0
		2: front_share = car.awd_front_split
		_: front_share = 0.0
	if front_share > 0.0001:
		var pair: Array = _diff_split(total * front_share, wheels[WHEEL_FL], wheels[WHEEL_FR])
		out[WHEEL_FL] = pair[0]
		out[WHEEL_FR] = pair[1]
	if front_share < 0.9999:
		var pair2: Array = _diff_split(total * (1.0 - front_share), wheels[WHEEL_RL], wheels[WHEEL_RR])
		out[WHEEL_RL] = pair2[0]
		out[WHEEL_RR] = pair2[1]
	return out

func _diff_split(t_axle: float, left: Wheel, right: Wheel) -> Array:
	var tl: float = t_axle * 0.5
	var tr: float = t_axle * 0.5
	if car.differential == 1:
		var dw: float = left.omega - right.omega
		var cap: float = car.lsd_lock_ratio * absf(t_axle) + car.lsd_preload
		var transfer: float = clampf(dw * 14.0, -cap, cap)
		tl -= transfer
		tr += transfer
	return [tl, tr]

# ==================================================================== visuals
func _update_visuals(_dt: float) -> void:
	for i in 4:
		if i >= wheel_pivots.size():
			break
		var w: Wheel = wheels[i]
		var p: Node3D = wheel_pivots[i]
		var s: Node3D = wheel_spins[i]
		var comp: float = w.compression if w.contact else 0.0
		p.position.y = car.wheel_radius + (comp - w.static_comp)
		p.position.z = w.axle_z
		p.position.x = w.axle_x
		if w.is_front:
			p.rotation.y = w.steer
		s.rotation.x = -w.spin_angle
	# brake light
	if tail_mat != null:
		tail_mat.emission_energy_multiplier = 0.9 + brake * 4.5 + (1.0 if handbrake > 0.3 else 0.0)

func get_gear_label() -> String:
	if gear < 0:
		return "R"
	if gear == 0:
		return "N"
	return str(gear)

func get_camera_target_position() -> Vector3:
	return global_position + Vector3(0, 0.35, 0)
