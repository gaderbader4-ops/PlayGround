class_name CarData
extends Resource
## Complete setup for one original car. Everything the physics, drivetrain,
## visual builder and UI need is authored in a .tres resource.

# ------------------------------------------------------------------ identity
@export_group("الهوية | Identity")
@export var id: String = "falcon_s"
@export var name_ar: String = "صقر S"
@export var name_en: String = "FALCON S"
@export var tagline_ar: String = "كوبيه الطريق المفتوح"
@export_multiline var description_ar: String = ""
@export var class_ar: String = "رياضية"
@export var price: int = 0
@export var is_starter: bool = false

# ------------------------------------------------------------------ visuals
@export_group("المظهر | Styling")
@export_enum("falcon", "reem", "rimal", "nasr") var body_style: String = "falcon"
@export var body_color: Color = Color(0.0, 0.78, 0.76)
@export var accent_color: Color = Color(0.06, 0.07, 0.09)
@export var rim_color: Color = Color(0.78, 0.80, 0.84)
@export var caliper_color: Color = Color(1.0, 0.35, 0.15)
@export var brake_light_color: Color = Color(1.0, 0.10, 0.06)
@export var body_height_scale: float = 1.0
@export var body_width_scale: float = 1.0
@export var has_wing: bool = true
@export var has_roof_rack: bool = false

# ------------------------------------------------------------------ chassis
@export_group("الهيكل والأبعاد | Chassis & Dimensions")
@export var mass: float = 1420.0
## Static centre-of-mass height above the ground (m). Lower = less weight transfer.
@export var cg_height: float = 0.47
@export var wheelbase: float = 2.72
@export var track_width: float = 1.64
## Position of front axle on local Z (forward is -Z).
@export var front_axle_z: float = -1.36
@export var rear_axle_z: float = 1.36
@export var front_weight_distribution: float = 0.52
@export var wheel_radius: float = 0.35
@export var wheel_width: float = 0.27
@export var mount_height: float = 0.20
## Drag coefficient x frontal area (Cd·A, m²), used directly as 0.5·rho·CdA·v².
@export var drag_area: float = 0.62

# ------------------------------------------------------------------ suspension
@export_group("التعليق | Suspension")
@export var rest_length: float = 0.30
@export var stiffness_front: float = 44000.0
@export var stiffness_rear: float = 40000.0
@export var damping_front: float = 4200.0
@export var damping_rear: float = 3900.0
## Anti-roll bar stiffness (N/m of left/right compression difference).
@export var arb_front: float = 22000.0
@export var arb_rear: float = 15000.0
@export var bump_stop_stiffness: float = 150000.0
@export_range(0.55, 0.95) var bump_stop_start: float = 0.78
@export_range(0.4, 0.8) var damper_rebound_ratio: float = 0.65

# ------------------------------------------------------------------ tires
@export_group("الإطارات | Tires (Pacejka MF simplified)")
## Pacejka stiffness factor B, shape C, curvature E and peak grip per axle.
@export var tire_B: float = 9.5
@export var tire_C: float = 1.55
@export var tire_E: float = 0.55
@export var grip_front: float = 1.24
@export var grip_rear: float = 1.28
## Load sensitivity: mu_eff = mu * (1 - k*(Fz/Fz0 - 1)), clamped.
@export var load_sensitivity: float = 0.085
## Slip speeds below this are blended; sets low-speed stability.
@export var slip_ref_speed: float = 2.2
@export var rolling_resistance: float = 0.014
## Grip multiplier off the asphalt ribbon (sand/dirt/grass).
@export var offroad_grip: float = 0.72
@export var wheel_inertia: float = 2.1

# ------------------------------------------------------------------ engine
@export_group("المحرك | Engine")
## x = RPM (curve max_domain = max_rpm), y = torque in N·m at wide-open throttle.
@export var torque_curve: Curve
@export var max_rpm: float = 8000.0
@export var redline_rpm: float = 7200.0
@export var idle_rpm: float = 900.0
@export var launch_rpm: float = 3200.0
@export var engine_braking_torque: float = 38.0
@export var engine_inertia: float = 0.22

# ------------------------------------------------------------------ drivetrain
@export_group("ناقل الحركة | Transmission")
## 0 = RWD, 1 = FWD, 2 = AWD
@export_enum("RWD", "FWD", "AWD") var drivetrain: int = 0
## Fraction of AWD torque sent forward (rear gets 1 - value).
@export_range(0.0, 1.0) var awd_front_split: float = 0.4
## Forward gear ratios (first → last).
@export var gear_ratios: Array[float] = [3.35, 2.10, 1.52, 1.18, 0.95, 0.78]
@export var reverse_ratio: float = 3.20
@export var final_drive: float = 3.55
@export_range(0.7, 1.0) var drivetrain_efficiency: float = 0.90
@export var shift_time: float = 0.22
@export var auto_up_rpm: float = 7150.0
@export var auto_down_rpm: float = 3100.0
## 0 = open differential, 1 = limited-slip differential
@export_enum("Open", "LSD") var differential: int = 1
## Maximum lock torque as a fraction of axle input torque.
@export_range(0.0, 1.0) var lsd_lock_ratio: float = 0.55
@export var lsd_preload: float = 250.0
@export var rev_limit_hard: bool = true

# ------------------------------------------------------------------ brakes
@export_group("الفرامل | Brakes")
## Total brake torque at all four calipers at full pedal (N·m).
@export var brake_torque_total: float = 5600.0
## Fraction of brake torque sent to the front axle (0.5 = equal).
@export_range(0.3, 0.9) var brake_bias: float = 0.64
## Rear parking/handbrake torque applied to each rear wheel (N·m).
@export var handbrake_torque: float = 3200.0
@export var abs_target_slip: float = 0.14

# ------------------------------------------------------------------ aero
@export_group("الديناميكا الهوائية | Aerodynamics")
@export var downforce_front: float = 0.34
@export var downforce_rear: float = 0.52

# ------------------------------------------------------------------ steering
@export_group("التوجيه | Steering")
@export var max_steer_low_deg: float = 34.0
@export var max_steer_high_deg: float = 8.0
@export var steer_speed_ref: float = 58.0
@export var steer_rate: float = 3.2
@export var steer_return_rate: float = 5.2
@export_range(0.0, 1.0) var ackermann: float = 0.75

# ------------------------------------------------------------------ helpers
func engine_torque_at(rpm: float) -> float:
	if torque_curve == null:
		return max(80.0, 600.0 - absf(rpm - 4500.0) * 0.07)
	var x := clampf(rpm, 0.0, max_rpm)
	return maxf(0.0, torque_curve.sample(x))

func peak_torque() -> float:
	var best := 0.0
	if torque_curve != null:
		for i in 60:
			best = maxf(best, torque_curve.sample(float(i) / 59.0 * max_rpm))
	else:
		best = engine_torque_at(4500.0)
	return best

func peak_power_hp() -> float:
	var best_w := 0.0
	for i in 80:
		var rpm := lerpf(idle_rpm, redline_rpm, float(i) / 79.0)
		best_w = max(best_w, engine_torque_at(rpm) * rpm * TAU / 60.0)
	return int(round(best_w / 745.7))

func peak_torque_nm() -> int:
	return int(round(peak_torque()))

## Top speed from force balance in top gear: F_traction(rpm) = ½ρ·CdA·v² + Crr·m·g.
func theoretical_top_speed_ms() -> float:
	var top_ratio: float = gear_ratios[gear_ratios.size() - 1] if gear_ratios.size() > 0 else 1.0
	var best := 1.0
	var v := 1.0
	while v < 160.0:
		var rpm: float = v / wheel_radius * top_ratio * final_drive * 60.0 / TAU
		if rpm > redline_rpm:
			break
		var tractive: float = engine_torque_at(maxf(rpm, idle_rpm)) * top_ratio * final_drive * drivetrain_efficiency / wheel_radius
		var drag: float = 0.5 * 1.225 * drag_area * v * v + rolling_resistance * mass * 9.81
		if tractive < drag:
			break
		best = v
		v += 0.25
	return best

func top_speed_kmh() -> int:
	return int(round(theoretical_top_speed_ms() * 3.6))

func power_to_weight() -> float:
	return float(peak_power_hp()) / (mass / 1000.0)

## Cheap 0-100 km/h estimate using traction-limited force integration.
func estimate_zero_to_100() -> float:
	var v := 0.0
	var t := 0.0
	var dt := 0.01
	while v < 27.7778 and t < 12.0:
		var top_ratio: float = 3.35
		var rpm: float = maxf(idle_rpm, v / wheel_radius * top_ratio * final_drive * 60.0 / TAU)
		var gear: int = 1
		while gear < gear_ratios.size() and rpm > auto_up_rpm:
			gear += 1
			top_ratio = gear_ratios[gear - 1]
			rpm = v / wheel_radius * top_ratio * final_drive * 60.0 / TAU
		var torque: float = engine_torque_at(minf(rpm, redline_rpm)) * top_ratio * final_drive * drivetrain_efficiency
		var drive_force: float = torque / wheel_radius
		var traction_limit: float = mass * 9.81 * 0.58 * grip_rear * (1.0 if drivetrain == 0 else 0.95)
		var force: float = minf(drive_force, traction_limit)
		force -= 0.5 * 1.225 * drag_area * v * v + rolling_resistance * mass * 9.81
		var a: float = force / mass
		v += a * dt
		t += dt
	return t

func drivetrain_name() -> String:
	match drivetrain:
		1: return "FWD"
		2: return "AWD"
		_: return "RWD"

func diff_name() -> String:
	return "LSD" if differential == 1 else "Open"

func static_compression_front() -> float:
	return mass * 9.81 * front_weight_distribution / (2.0 * stiffness_front)

func static_compression_rear() -> float:
	return mass * 9.81 * (1.0 - front_weight_distribution) / (2.0 * stiffness_rear)

func max_steer_low_rad() -> float:
	return deg_to_rad(max_steer_low_deg)

func max_steer_high_rad() -> float:
	return deg_to_rad(max_steer_high_deg)
