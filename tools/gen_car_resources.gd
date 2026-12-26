extends SceneTree
## Offline generator for the original CarData resources.
## Run: godot --headless --path . --script tools/gen_car_resources.gd

func _init() -> void:
	var CarDataScript = load("res://scripts/vehicle/car_data.gd")
	var specs := [
		{
			"id": "falcon_s", "name_ar": "صقر S", "name_en": "FALCON S",
			"tagline_ar": "كوبيه الطريق المفتوح", "class_ar": "رياضية كوبيه", "price": 0, "is_starter": true,
			"description_ar": "دفع خلفي خالص، محرك سداسي مزدوج التوربو، وتوازن مثالي بين قوة الانطلاق وثبات المنعطفات. السيارة الأولى لكل رحلة في إقليم سهيل.",
			"body_style": "falcon", "body_color": Color(0.0, 0.70, 0.69), "accent_color": Color(0.045, 0.055, 0.07),
			"rim_color": Color(0.80, 0.82, 0.86), "caliper_color": Color(1.0, 0.33, 0.12),
			"mass": 1420.0, "cg_height": 0.46, "wheelbase": 2.74, "track_width": 1.64,
			"front_axle_z": -1.37, "rear_axle_z": 1.37, "front_weight_distribution": 0.52,
			"wheel_radius": 0.35, "wheel_width": 0.27, "mount_height": 0.20, "drag_area": 0.74,
			"rest_length": 0.30, "stiffness_front": 44000.0, "stiffness_rear": 40000.0,
			"damping_front": 4200.0, "damping_rear": 3900.0, "arb_front": 22000.0, "arb_rear": 15000.0,
			"tire_B": 9.5, "tire_C": 1.55, "tire_E": 0.55, "grip_front": 1.24, "grip_rear": 1.28,
			"load_sensitivity": 0.085, "slip_ref_speed": 2.2, "rolling_resistance": 0.014, "offroad_grip": 0.72,
			"wheel_inertia": 2.1, "torque_points": [[0, 270], [900, 270], [1600, 390], [2600, 520], [3400, 575], [4400, 585], [5400, 555], [6400, 480], [7100, 410], [7800, 330], [8000, 300]],
			"max_rpm": 8000.0, "redline_rpm": 7100.0, "idle_rpm": 900.0, "launch_rpm": 3200.0,
			"engine_braking_torque": 38.0, "engine_inertia": 0.22,
			"drivetrain": 0, "awd_front_split": 0.4,
			"gear_ratios": [3.35, 2.10, 1.52, 1.18, 0.95, 0.78], "reverse_ratio": 3.20, "final_drive": 3.85,
			"drivetrain_efficiency": 0.90, "shift_time": 0.22, "auto_up_rpm": 6650.0, "auto_down_rpm": 3050.0,
			"differential": 1, "lsd_lock_ratio": 0.55, "lsd_preload": 250.0,
			"brake_torque_total": 5600.0, "brake_bias": 0.64, "handbrake_torque": 3200.0, "abs_target_slip": 0.14,
			"downforce_front": 0.34, "downforce_rear": 0.52,
			"max_steer_low_deg": 34.0, "max_steer_high_deg": 8.0, "steer_speed_ref": 58.0,
			"steer_rate": 3.2, "steer_return_rate": 5.2, "ackermann": 0.75,
		},
		{
			"id": "reem_204", "name_ar": "ريم 204", "name_en": "REEM 204",
			"tagline_ar": "شرسة المدينة الصغيرة", "class_ar": "هاتشباك حارة", "price": 0, "is_starter": true,
			"description_ar": "هاتشباك خفيفة بدفع أمامي ومحرك رباعي الأسطوانات متعدد الصمامات. سريعة الاستجابة، عملية في شوارع المدينة، وممتعة في المنعطفات الضيقة.",
			"body_style": "reem", "body_color": Color(0.90, 0.89, 0.84), "accent_color": Color(0.72, 0.08, 0.10),
			"rim_color": Color(0.16, 0.17, 0.20), "caliper_color": Color(0.80, 0.10, 0.10),
			"mass": 1180.0, "cg_height": 0.52, "wheelbase": 2.56, "track_width": 1.54,
			"front_axle_z": -1.28, "rear_axle_z": 1.28, "front_weight_distribution": 0.61,
			"wheel_radius": 0.33, "wheel_width": 0.24, "mount_height": 0.20, "drag_area": 0.66,
			"rest_length": 0.30, "stiffness_front": 33000.0, "stiffness_rear": 30000.0,
			"damping_front": 3200.0, "damping_rear": 3000.0, "arb_front": 18000.0, "arb_rear": 15000.0,
			"tire_B": 9.5, "tire_C": 1.55, "tire_E": 0.55, "grip_front": 1.12, "grip_rear": 1.20,
			"load_sensitivity": 0.09, "slip_ref_speed": 2.2, "rolling_resistance": 0.014, "offroad_grip": 0.72,
			"wheel_inertia": 1.4, "torque_points": [[0, 180], [900, 180], [1600, 260], [2600, 340], [3200, 365], [4500, 350], [5500, 305], [6200, 250], [6800, 190], [7200, 140]],
			"max_rpm": 7200.0, "redline_rpm": 6500.0, "idle_rpm": 850.0, "launch_rpm": 2800.0,
			"engine_braking_torque": 26.0, "engine_inertia": 0.16,
			"drivetrain": 1, "awd_front_split": 1.0,
			"gear_ratios": [3.45, 2.05, 1.42, 1.08, 0.86, 0.72], "reverse_ratio": 3.30, "final_drive": 4.10,
			"drivetrain_efficiency": 0.89, "shift_time": 0.18, "auto_up_rpm": 5950.0, "auto_down_rpm": 2650.0,
			"differential": 1, "lsd_lock_ratio": 0.35, "lsd_preload": 120.0,
			"brake_torque_total": 5000.0, "brake_bias": 0.68, "handbrake_torque": 2600.0, "abs_target_slip": 0.14,
			"downforce_front": 0.08, "downforce_rear": 0.14,
			"max_steer_low_deg": 35.0, "max_steer_high_deg": 10.0, "steer_speed_ref": 50.0,
			"steer_rate": 3.6, "steer_return_rate": 5.6, "ackermann": 0.80,
			"has_wing": false,
		},
		{
			"id": "rimal_4x4", "name_ar": "رمال 4×4", "name_en": "RIMAL 4X4",
			"tagline_ar": "سيد الكثبان والطرق الوعرة", "class_ar": "دفع رباعي رياضي", "price": 18000, "is_starter": false,
			"description_ar": "مركبة استكشاف قوية بنظام دفع رباعي دائم وتعليق طويل النفس. مثالية للطرق الترابية والرمال، ومفاجئة على الأسفلت بفضل عزمها العالي.",
			"body_style": "rimal", "body_color": Color(0.80, 0.58, 0.25), "accent_color": Color(0.07, 0.08, 0.08),
			"rim_color": Color(0.20, 0.21, 0.22), "caliper_color": Color(0.90, 0.38, 0.10),
			"mass": 2100.0, "cg_height": 0.67, "wheelbase": 2.90, "track_width": 1.78,
			"front_axle_z": -1.45, "rear_axle_z": 1.45, "front_weight_distribution": 0.54,
			"wheel_radius": 0.43, "wheel_width": 0.33, "mount_height": 0.24, "drag_area": 1.12,
			"rest_length": 0.39, "stiffness_front": 50000.0, "stiffness_rear": 46000.0,
			"damping_front": 5000.0, "damping_rear": 4600.0, "arb_front": 24000.0, "arb_rear": 18000.0,
			"bump_stop_stiffness": 180000.0, "bump_stop_start": 0.82,
			"tire_B": 8.5, "tire_C": 1.50, "tire_E": 0.60, "grip_front": 1.16, "grip_rear": 1.20,
			"load_sensitivity": 0.08, "slip_ref_speed": 2.4, "rolling_resistance": 0.018, "offroad_grip": 0.88,
			"wheel_inertia": 3.6, "torque_points": [[0, 280], [900, 280], [1700, 450], [2500, 620], [3200, 660], [4000, 640], [4800, 590], [5400, 520], [5900, 450], [6400, 360], [6600, 320]],
			"max_rpm": 6600.0, "redline_rpm": 5900.0, "idle_rpm": 800.0, "launch_rpm": 2300.0,
			"engine_braking_torque": 55.0, "engine_inertia": 0.34,
			"drivetrain": 2, "awd_front_split": 0.42,
			"gear_ratios": [4.20, 2.60, 1.70, 1.25, 1.00, 0.82, 0.64], "reverse_ratio": 4.0, "final_drive": 3.90,
			"drivetrain_efficiency": 0.87, "shift_time": 0.30, "auto_up_rpm": 5250.0, "auto_down_rpm": 2300.0,
			"differential": 1, "lsd_lock_ratio": 0.62, "lsd_preload": 420.0,
			"brake_torque_total": 7200.0, "brake_bias": 0.62, "handbrake_torque": 4000.0, "abs_target_slip": 0.14,
			"downforce_front": 0.10, "downforce_rear": 0.16,
			"max_steer_low_deg": 36.0, "max_steer_high_deg": 11.0, "steer_speed_ref": 46.0,
			"steer_rate": 3.0, "steer_return_rate": 4.8, "ackermann": 0.62,
			"has_wing": false, "has_roof_rack": true, "body_height_scale": 1.0, "body_width_scale": 1.06,
		},
		{
			"id": "nasr_x", "name_ar": "نسر X", "name_en": "NASR X",
			"tagline_ar": "أسطورة الطرق السريعة", "class_ar": "هايبركار", "price": 45000, "is_starter": false,
			"description_ar": "قمة ما وصلت إليه هندسة مسار: هيكل منخفض، دفع رباعي كهروهوائي، ومحرك V8 مزدوج التوربو بقوة تتجاوز 750 حصاناً. صُممت لتحطيم الأرقام.",
			"body_style": "nasr", "body_color": Color(1.0, 0.36, 0.08), "accent_color": Color(0.04, 0.045, 0.055),
			"rim_color": Color(0.12, 0.13, 0.15), "caliper_color": Color(0.10, 0.75, 0.95),
			"mass": 1560.0, "cg_height": 0.42, "wheelbase": 2.78, "track_width": 1.74,
			"front_axle_z": -1.38, "rear_axle_z": 1.40, "front_weight_distribution": 0.47,
			"wheel_radius": 0.36, "wheel_width": 0.30, "mount_height": 0.19, "drag_area": 1.02,
			"rest_length": 0.27, "stiffness_front": 62000.0, "stiffness_rear": 56000.0,
			"damping_front": 5200.0, "damping_rear": 4800.0, "arb_front": 32000.0, "arb_rear": 24000.0,
			"bump_stop_stiffness": 200000.0, "bump_stop_start": 0.78,
			"tire_B": 10.0, "tire_C": 1.58, "tire_E": 0.52, "grip_front": 1.30, "grip_rear": 1.38,
			"load_sensitivity": 0.08, "slip_ref_speed": 2.2, "rolling_resistance": 0.013, "offroad_grip": 0.68,
			"wheel_inertia": 2.3, "torque_points": [[0, 380], [900, 380], [2000, 560], [3200, 760], [4200, 860], [5000, 885], [5800, 870], [6600, 815], [7200, 770], [7800, 690], [8300, 590], [8500, 560]],
			"max_rpm": 8500.0, "redline_rpm": 7600.0, "idle_rpm": 1000.0, "launch_rpm": 4200.0,
			"engine_braking_torque": 48.0, "engine_inertia": 0.24,
			"drivetrain": 2, "awd_front_split": 0.35,
			"gear_ratios": [3.10, 2.00, 1.48, 1.15, 0.92, 0.76, 0.64], "reverse_ratio": 2.90, "final_drive": 3.45,
			"drivetrain_efficiency": 0.90, "shift_time": 0.12, "auto_up_rpm": 7150.0, "auto_down_rpm": 3250.0,
			"differential": 1, "lsd_lock_ratio": 0.65, "lsd_preload": 320.0,
			"brake_torque_total": 6800.0, "brake_bias": 0.66, "handbrake_torque": 3600.0, "abs_target_slip": 0.14,
			"downforce_front": 0.62, "downforce_rear": 0.90,
			"max_steer_low_deg": 32.0, "max_steer_high_deg": 7.2, "steer_speed_ref": 68.0,
			"steer_rate": 3.4, "steer_return_rate": 5.4, "ackermann": 0.70,
		},
	]

	for s: Dictionary in specs:
		var c = CarDataScript.new()
		c.id = s["id"]
		c.name_ar = s["name_ar"]
		c.name_en = s["name_en"]
		c.tagline_ar = s["tagline_ar"]
		c.description_ar = s["description_ar"]
		c.class_ar = s["class_ar"]
		c.price = int(s["price"])
		c.is_starter = bool(s["is_starter"])
		c.body_style = s["body_style"]
		c.body_color = s["body_color"]
		c.accent_color = s["accent_color"]
		c.rim_color = s["rim_color"]
		c.caliper_color = s["caliper_color"]
		c.body_height_scale = float(s.get("body_height_scale", 1.0))
		c.body_width_scale = float(s.get("body_width_scale", 1.0))
		c.has_wing = bool(s.get("has_wing", true))
		c.has_roof_rack = bool(s.get("has_roof_rack", false))
		for key in ["mass", "cg_height", "wheelbase", "track_width", "front_axle_z", "rear_axle_z",
			"front_weight_distribution", "wheel_radius", "wheel_width", "mount_height", "drag_area",
			"rest_length", "stiffness_front", "stiffness_rear", "damping_front", "damping_rear",
			"arb_front", "arb_rear", "bump_stop_stiffness", "bump_stop_start", "damper_rebound_ratio",
			"tire_B", "tire_C", "tire_E", "grip_front", "grip_rear", "load_sensitivity", "slip_ref_speed",
			"rolling_resistance", "offroad_grip", "wheel_inertia", "max_rpm", "redline_rpm", "idle_rpm",
			"launch_rpm", "engine_braking_torque", "engine_inertia", "awd_front_split", "reverse_ratio",
			"final_drive", "drivetrain_efficiency", "shift_time", "auto_up_rpm", "auto_down_rpm",
			"lsd_lock_ratio", "lsd_preload", "brake_torque_total", "brake_bias", "handbrake_torque",
			"abs_target_slip", "downforce_front", "downforce_rear", "max_steer_low_deg", "max_steer_high_deg",
			"steer_speed_ref", "steer_rate", "steer_return_rate", "ackermann"]:
			if s.has(key):
				c.set(key, float(s[key]))
		c.drivetrain = int(s["drivetrain"])
		c.differential = int(s["differential"])
		var gears: Array[float] = []
		for g in s["gear_ratios"]:
			gears.append(float(g))
		c.gear_ratios = gears
		c.torque_curve = _build_torque_curve(s["torque_points"], float(s["max_rpm"]))
		var path: String = "res://resources/cars/%s.tres" % s["id"]
		var err := ResourceSaver.save(c, path)
		print("Saved ", path, " err=", err, " peak_hp=", c.peak_power_hp(), " top_est=", c.top_speed_kmh(), " 0-100=", snappedf(c.estimate_zero_to_100(), 0.01))
	quit()

func _build_torque_curve(points: Array, max_rpm: float) -> Curve:
	var curve := Curve.new()
	curve.min_value = 0.0
	curve.max_value = 1000.0
	curve.max_domain = max_rpm
	var n := points.size()
	# Cubic Hermite with finite-difference slopes, sampled densely + linear segments.
	var rpm := 0.0
	while rpm <= max_rpm + 0.01:
		var val := _hermite(points, rpm)
		curve.add_point(Vector2(rpm, val), 0.0, 0.0, Curve.TANGENT_LINEAR, Curve.TANGENT_LINEAR)
		rpm += 100.0
	return curve

func _slope(points: Array, i: int) -> float:
	var n := points.size()
	if i == 0:
		return (float(points[1][1]) - float(points[0][1])) / (float(points[1][0]) - float(points[0][0]))
	if i == n - 1:
		return (float(points[n - 1][1]) - float(points[n - 2][1])) / (float(points[n - 1][0]) - float(points[n - 2][0]))
	return (float(points[i + 1][1]) - float(points[i - 1][1])) / (float(points[i + 1][0]) - float(points[i - 1][0]))

func _hermite(points: Array, x: float) -> float:
	var n := points.size()
	if x <= float(points[0][0]):
		return float(points[0][1])
	if x >= float(points[n - 1][0]):
		return float(points[n - 1][1])
	var i := 0
	while i < n - 2 and x > float(points[i + 1][0]):
		i += 1
	var x0 := float(points[i][0])
	var x1 := float(points[i + 1][0])
	var y0 := float(points[i][1])
	var y1 := float(points[i + 1][1])
	var h := x1 - x0
	var t := (x - x0) / h
	var m0 := _slope(points, i) * h
	var m1 := _slope(points, i + 1) * h
	var t2 := t * t
	var t3 := t2 * t
	return (2.0 * t3 - 3.0 * t2 + 1.0) * y0 + (t3 - 2.0 * t2 + t) * m0 + (-2.0 * t3 + 3.0 * t2) * y1 + (t3 - t2) * m1
