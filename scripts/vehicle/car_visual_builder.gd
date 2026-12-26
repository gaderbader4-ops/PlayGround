class_name CarVisualBuilder
extends RefCounted
## Builds original stylised car models from primitives and lofted hulls.
## All coordinates are in "ground space": y = 0 is the road, -Z is forward.

const WHEEL_RUBBER := Color(0.035, 0.035, 0.04)
const WHEEL_DARK := Color(0.12, 0.125, 0.14)
const GLASS_TINT := Color(0.025, 0.05, 0.075)

static func make_material(color: Color, metallic: float = 0.0, roughness: float = 0.5, emission: Color = Color.BLACK, energy: float = 0.0, unshaded: bool = false) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	m.albedo_color = color
	m.metallic = metallic
	m.roughness = roughness
	if energy > 0.0:
		m.emission_enabled = true
		m.emission = emission
		m.emission_energy_multiplier = energy
	if unshaded:
		m.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	return m

static func build(car: CarData, parent: Node3D) -> Dictionary:
	var info: Dictionary = {
		"wheels": [], "tail_mat": null, "head_spots": [], "steer_spin": null,
		"col_center_y": 0.55, "col_h": 0.72, "col_len": car.wheelbase + 1.5, "col_w": car.track_width + 0.08,
		"roof_y": 1.3, "driver_eye": Vector3(-0.36, 1.08, 0.15), "car_length": 4.2,
	}
	var style := car.body_style
	if style == "reem":
		info["col_center_y"] = 0.66
		info["col_h"] = 0.86
		info["col_len"] = car.wheelbase + 1.38
		info["col_w"] = car.track_width + 0.06
		info["roof_y"] = 1.44
		info["driver_eye"] = Vector3(-0.35, 1.18, 0.16)
		info["car_length"] = 3.95
	elif style == "rimal":
		info["col_center_y"] = 0.68
		info["col_h"] = 0.98
		info["col_len"] = car.wheelbase + 1.5
		info["col_w"] = car.track_width + 0.08
		info["roof_y"] = 1.74
		info["driver_eye"] = Vector3(-0.38, 1.45, 0.18)
		info["car_length"] = 4.45
	elif style == "nasr":
		info["col_center_y"] = 0.48
		info["col_h"] = 0.62
		info["col_len"] = car.wheelbase + 1.74
		info["col_w"] = car.track_width + 0.10
		info["roof_y"] = 1.14
		info["driver_eye"] = Vector3(-0.36, 0.94, 0.12)
		info["car_length"] = 4.55
	else:
		info["driver_eye"] = Vector3(-0.36, 1.06, 0.12)

	var paint := make_material(car.body_color, 0.62, 0.24)
	paint.clearcoat_enabled = true
	paint.clearcoat = 0.9
	paint.clearcoat_roughness = 0.08
	var accent := make_material(car.accent_color, 0.35, 0.36)
	var carbon := make_material(Color(0.035, 0.04, 0.046), 0.25, 0.45)
	var glass := make_material(GLASS_TINT, 0.78, 0.07)
	var chrome := make_material(Color(0.72, 0.74, 0.78), 0.95, 0.16)
	var rim_mat := make_material(car.rim_color, 0.88, 0.28)
	var rim_dark := make_material(Color(car.rim_color.r * 0.28, car.rim_color.g * 0.28, car.rim_color.b * 0.28), 0.7, 0.4)
	var caliper_mat := make_material(car.caliper_color, 0.4, 0.35)
	var head_mat := make_material(Color(0.92, 0.97, 1.0), 0.2, 0.12, Color(0.78, 0.92, 1.0), 3.2, false)
	var tail_mat := make_material(Color(0.55, 0.02, 0.02), 0.25, 0.25, car.brake_light_color, 0.9, false)
	info["tail_mat"] = tail_mat
	var reverse_mat := make_material(Color(0.8, 0.8, 0.78), 0.2, 0.25, Color(1, 1, 0.9), 0.25, false)

	match style:
		"nasr": _build_nasr(parent, car, paint, accent, carbon, glass, chrome, head_mat, tail_mat, info)
		"reem": _build_reem(parent, car, paint, accent, carbon, glass, chrome, head_mat, tail_mat, reverse_mat, info)
		"rimal": _build_rimal(parent, car, paint, accent, carbon, glass, chrome, head_mat, tail_mat, info)
		_: _build_falcon(parent, car, paint, accent, carbon, glass, chrome, head_mat, tail_mat, info)

	# wheels -----------------------------------------------------------
	var wheel_mats := {"rubber": make_material(WHEEL_RUBBER, 0.0, 0.92), "rim": rim_mat, "rim_dark": rim_dark, "caliper": caliper_mat}
	var positions := [
		Vector3(-car.track_width * 0.5, car.wheel_radius, car.front_axle_z),
		Vector3(car.track_width * 0.5, car.wheel_radius, car.front_axle_z),
		Vector3(-car.track_width * 0.5, car.wheel_radius, car.rear_axle_z),
		Vector3(car.track_width * 0.5, car.wheel_radius, car.rear_axle_z),
	]
	for i in 4:
		info["wheels"].append(_build_wheel(parent, positions[i], car.wheel_radius, car.wheel_width, wheel_mats, i >= 2))

	# blob contact shadow ---------------------------------------------
	var shadow := MeshInstance3D.new()
	var quad := QuadMesh.new()
	quad.size = Vector2(car.track_width + 0.9, info["car_length"] + 0.5)
	shadow.mesh = quad
	shadow.rotation.x = -PI * 0.5
	shadow.position = Vector3(0, 0.018, 0.02)
	var sh_mat := ShaderMaterial.new()
	sh_mat.shader = load("res://assets/shaders/car_shadow.gdshader")
	shadow.material_override = sh_mat
	shadow.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	parent.add_child(shadow)

	# headlight spot lights -------------------------------------------
	var hy: float = 0.62
	var hz: float = -1.95
	if style == "reem":
		hy = 0.75
		hz = -1.72
	elif style == "rimal":
		hy = 1.02
		hz = -2.05
	elif style == "nasr":
		hy = 0.50
		hz = -2.08
	for side in [-1.0, 1.0]:
		var spot := SpotLight3D.new()
		spot.position = Vector3(side * (car.track_width * 0.30), hy, hz)
		spot.spot_range = 46.0
		spot.spot_angle = 26.0
		spot.spot_attenuation = 1.1
		spot.light_color = Color(0.82, 0.92, 1.0)
		spot.light_energy = 0.0
		spot.shadow_enabled = false
		spot.visible = false
		parent.add_child(spot)
		info["head_spots"].append(spot)
	return info

# ---------------------------------------------------------------- helpers
static func _mi(parent: Node3D, mesh: Mesh, mat: Material, pos: Vector3 = Vector3.ZERO, rot: Vector3 = Vector3.ZERO, name: String = "") -> MeshInstance3D:
	var mi := MeshInstance3D.new()
	mi.mesh = mesh
	mi.material_override = mat
	mi.position = pos
	mi.rotation = rot
	if name != "":
		mi.name = name
	parent.add_child(mi)
	return mi

static func _box(parent: Node3D, size: Vector3, pos: Vector3, mat: Material, rot: Vector3 = Vector3.ZERO) -> MeshInstance3D:
	var b := BoxMesh.new()
	b.size = size
	return _mi(parent, b, mat, pos, rot)

static func _beam(parent: Node3D, a: Vector3, b: Vector3, thickness: float, mat: Material, depth: float = -1.0) -> MeshInstance3D:
	var d := b - a
	var length := d.length()
	if length < 0.001:
		return null
	var box := BoxMesh.new()
	box.size = Vector3(thickness, thickness if depth < 0.0 else depth, length)
	var mi := MeshInstance3D.new()
	mi.mesh = box
	mi.material_override = mat
	mi.position = (a + b) * 0.5
	var dir := d.normalized()
	var up := Vector3.UP
	if absf(dir.dot(up)) > 0.97:
		up = Vector3.RIGHT
	mi.basis = Basis.looking_at(dir, up)
	parent.add_child(mi)
	return mi

static func _cyl(parent: Node3D, radius: float, height: float, pos: Vector3, mat: Material, rot: Vector3 = Vector3.ZERO, top_radius: float = -1.0, segments: int = 20) -> MeshInstance3D:
	var c := CylinderMesh.new()
	c.top_radius = radius if top_radius < 0.0 else top_radius
	c.bottom_radius = radius
	c.height = height
	c.radial_segments = segments
	c.rings = 1
	return _mi(parent, c, mat, pos, rot)

## Lower hull loft. Station = [z, half_width, top_half_width, y_bottom, y_top].
static func _loft_hull(parent: Node3D, stations: Array, mat: Material) -> MeshInstance3D:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var rings: Array = []
	for s in stations:
		var z: float = s[0]
		var w: float = s[1]
		var tw: float = s[2]
		var yb: float = s[3]
		var yt: float = s[4]
		var h: float = yt - yb
		rings.append([
			Vector3(-w * 0.84, yb, z), Vector3(w * 0.84, yb, z),
			Vector3(w, yb + h * 0.30, z), Vector3(w, yt - 0.11, z),
			Vector3(tw, yt, z), Vector3(-tw, yt, z),
			Vector3(-w, yt - 0.11, z), Vector3(-w, yb + h * 0.30, z),
		])
	_loft_rings(st, rings, true)
	st.generate_normals()
	var mi := MeshInstance3D.new()
	mi.mesh = st.commit()
	mi.material_override = mat
	parent.add_child(mi)
	return mi

## Greenhouse/canopy loft. Station = [z, w_bottom, w_top, y_bottom, y_top].
static func _loft_canopy(parent: Node3D, stations: Array, mat: Material) -> MeshInstance3D:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var rings: Array = []
	for s in stations:
		var z: float = s[0]
		var wb: float = s[1]
		var wt: float = s[2]
		var yb: float = s[3]
		var yt: float = s[4]
		rings.append([Vector3(-wb, yb, z), Vector3(wb, yb, z), Vector3(wt, yt, z), Vector3(-wt, yt, z)])
	_loft_rings(st, rings, true)
	st.generate_normals()
	var mi := MeshInstance3D.new()
	mi.mesh = st.commit()
	mi.material_override = mat
	parent.add_child(mi)
	return mi

static func _loft_rings(st: SurfaceTool, rings: Array, caps: bool) -> void:
	var n: int = rings[0].size()
	for i in range(rings.size() - 1):
		var a: Array = rings[i]
		var b: Array = rings[i + 1]
		for k in n:
			var k2: int = (k + 1) % n
			var A: Vector3 = a[k]
			var B: Vector3 = a[k2]
			var C: Vector3 = b[k2]
			var D: Vector3 = b[k]
			st.add_vertex(A); st.add_vertex(C); st.add_vertex(B)
			st.add_vertex(A); st.add_vertex(D); st.add_vertex(C)
	if caps:
		for cap in [0, rings.size() - 1]:
			var r: Array = rings[cap]
			var center := Vector3.ZERO
			for p in r:
				center += p
			center /= float(n)
			for k in n:
				var k2: int = (k + 1) % n
				if cap == 0:
					st.add_vertex(center); st.add_vertex(r[k2]); st.add_vertex(r[k])
				else:
					st.add_vertex(center); st.add_vertex(r[k]); st.add_vertex(r[k2])

static func _build_wheel(parent: Node3D, pos: Vector3, radius: float, width: float, mats: Dictionary, rear: bool) -> Dictionary:
	var pivot := Node3D.new()
	pivot.position = pos
	parent.add_child(pivot)
	var spin := Node3D.new()
	pivot.add_child(spin)
	var zrot := Vector3(0, 0, PI * 0.5)
	# tyre and rim
	_cyl(spin, radius, width, Vector3.ZERO, mats["rubber"], zrot, radius, 24)
	_cyl(spin, radius * 0.66, width + 0.014, Vector3.ZERO, mats["rim_dark"], zrot, radius * 0.66, 20)
	# brake disc + spokes + hub
	_cyl(spin, radius * 0.55, width + 0.030, Vector3.ZERO, mats["caliper"], zrot, radius * 0.55, 18)
	for i in 3:
		var spoke := BoxMesh.new()
		spoke.size = Vector3(width * 1.05, radius * 1.02, radius * 0.115)
		var smi := MeshInstance3D.new()
		smi.mesh = spoke
		smi.material_override = mats["rim"]
		smi.rotation.x = float(i) * PI / 3.0
		spin.add_child(smi)
	_cyl(spin, radius * 0.19, width + 0.06, Vector3.ZERO, mats["rim"], zrot, radius * 0.19, 14)
	# static brake caliper (does not spin)
	var cal := BoxMesh.new()
	cal.size = Vector3(width * 1.02, radius * 0.42, radius * 0.30)
	_mi(pivot, cal, mats["caliper"], Vector3(0, radius * 0.46, 0))
	if rear:
		pivot.scale = Vector3(1.0, 1.0, 1.0)
	return {"pivot": pivot, "spin": spin}

static func _mirrors(parent: Node3D, w: float, y: float, z: float, paint: Material, accent: Material) -> void:
	for side in [-1.0, 1.0]:
		_beam(parent, Vector3(side * (w - 0.08), y + 0.02, z), Vector3(side * (w + 0.10), y + 0.07, z + 0.04), 0.035, accent)
		_box(parent, Vector3(0.19, 0.085, 0.12), Vector3(side * (w + 0.17), y + 0.085, z + 0.05), paint)

static func _lights_front(parent: Node3D, x: float, y: float, z: float, w: float, h: float, head_mat: Material, accent: Material) -> void:
	for side in [-1.0, 1.0]:
		_box(parent, Vector3(w, h, 0.085), Vector3(side * x, y, z), head_mat, Vector3(0, side * -0.10, 0))
		_box(parent, Vector3(w * 0.42, 0.022, 0.075), Vector3(side * (x + w * 0.28), y - h * 1.35, z - 0.005), head_mat, Vector3(0, side * -0.10, 0))
		_box(parent, Vector3(w * 1.18, h * 1.55, 0.035), Vector3(side * x, y, z + 0.055), accent, Vector3(0, side * -0.10, 0))

static func _lights_rear(parent: Node3D, x: float, y: float, z: float, w: float, h: float, tail_mat: Material, accent: Material) -> void:
	_box(parent, Vector3(w, h, 0.045), Vector3(0, y, z), tail_mat)
	_box(parent, Vector3(w * 1.07, h * 1.55, 0.04), Vector3(0, y, z - 0.025), accent)
	for side in [-1.0, 1.0]:
		_box(parent, Vector3(w * 0.20, h * 1.45, 0.055), Vector3(side * (x + w * 0.46), y, z + 0.005), tail_mat)

# ---------------------------------------------------------------- FALCON S
static func _build_falcon(parent: Node3D, car: CarData, paint: Material, accent: Material, carbon: Material, glass: Material, chrome: Material, head_mat: Material, tail_mat: Material, info: Dictionary) -> void:
	_loft_hull(parent, [
		[-2.16, 0.74, 0.62, 0.32, 0.56], [-2.04, 0.86, 0.74, 0.23, 0.66],
		[-1.62, 0.90, 0.80, 0.20, 0.75], [-1.10, 0.91, 0.81, 0.19, 0.82],
		[-0.62, 0.91, 0.82, 0.19, 0.86], [0.10, 0.92, 0.82, 0.19, 0.88],
		[0.95, 0.94, 0.82, 0.20, 0.92], [1.70, 0.91, 0.78, 0.24, 0.93],
		[2.04, 0.85, 0.72, 0.29, 0.88], [2.17, 0.75, 0.60, 0.34, 0.80],
	], paint)
	_loft_canopy(parent, [
		[-0.64, 0.79, 0.73, 0.85, 0.88], [-0.20, 0.81, 0.61, 0.86, 1.24],
		[0.34, 0.82, 0.65, 0.88, 1.31], [0.82, 0.82, 0.64, 0.90, 1.28],
		[1.28, 0.80, 0.58, 0.91, 1.04], [1.64, 0.78, 0.61, 0.92, 0.94],
	], glass)
	_box(parent, Vector3(1.24, 0.045, 1.02), Vector3(0, 1.315, 0.35), paint)
	for side in [-1.0, 1.0]:
		_beam(parent, Vector3(side * 0.77, 0.875, -0.62), Vector3(side * 0.625, 1.25, -0.18), 0.055, paint)
		_beam(parent, Vector3(side * 0.80, 0.91, 1.27), Vector3(side * 0.60, 1.29, 0.85), 0.065, paint)
		_beam(parent, Vector3(side * 0.78, 0.90, 0.34), Vector3(side * 0.655, 1.31, 0.34), 0.045, accent)
	# front end
	_box(parent, Vector3(1.72, 0.05, 0.32), Vector3(0, 0.20, -2.04), carbon)
	_box(parent, Vector3(1.08, 0.14, 0.06), Vector3(0, 0.36, -2.155), carbon)
	_box(parent, Vector3(1.36, 0.05, 0.07), Vector3(0, 0.285, -2.13), accent)
	_lights_front(parent, 0.58, 0.60, -2.10, 0.36, 0.055, head_mat, carbon)
	_mirrors(parent, 0.86, 0.885, -0.50, paint, accent)
	# side skirts / vents
	for side in [-1.0, 1.0]:
		_box(parent, Vector3(0.07, 0.10, 2.05), Vector3(side * 0.905, 0.215, 0.02), carbon)
		_box(parent, Vector3(0.025, 0.16, 0.48), Vector3(side * 0.915, 0.52, 0.88), carbon, Vector3(0, 0, side * 0.12))
		_box(parent, Vector3(0.03, 0.05, 0.46), Vector3(side * 0.845, 0.69, -0.95), carbon, Vector3(0.28, 0, 0))
	# rear
	_box(parent, Vector3(1.48, 0.12, 0.24), Vector3(0, 0.29, 2.05), carbon)
	for i in 5:
		_box(parent, Vector3(0.045, 0.13, 0.3), Vector3(-0.52 + float(i) * 0.26, 0.25, 2.11), carbon, Vector3(0.35, 0, 0))
	_lights_rear(parent, 0.64, 0.79, 2.175, 1.38, 0.055, tail_mat, carbon)
	for side in [-1.0, 1.0]:
		_cyl(parent, 0.06, 0.18, Vector3(side * 0.40, 0.33, 2.15), chrome, Vector3(PI * 0.5, 0, 0))
		_cyl(parent, 0.045, 0.19, Vector3(side * 0.40, 0.33, 2.15), carbon, Vector3(PI * 0.5, 0, 0))
	if car.has_wing:
		for side in [-1.0, 1.0]:
			_box(parent, Vector3(0.055, 0.22, 0.16), Vector3(side * 0.58, 1.02, 1.95), carbon, Vector3(-0.16, 0, 0))
			_box(parent, Vector3(0.035, 0.16, 0.36), Vector3(side * 0.76, 1.145, 2.0), accent)
		_box(parent, Vector3(1.50, 0.045, 0.32), Vector3(0, 1.14, 2.00), carbon, Vector3(-0.10, 0, 0))
		_box(parent, Vector3(0.02, 0.012, 0.30), Vector3(0, 1.118, 2.09), paint)
	# hood crease strips
	for side in [-1.0, 1.0]:
		_box(parent, Vector3(0.035, 0.012, 1.15), Vector3(side * 0.36, 0.796, -1.25), accent, Vector3(-0.115, side * 0.035, 0))

# ---------------------------------------------------------------- NASR X
static func _build_nasr(parent: Node3D, car: CarData, paint: Material, accent: Material, carbon: Material, glass: Material, chrome: Material, head_mat: Material, tail_mat: Material, info: Dictionary) -> void:
	_loft_hull(parent, [
		[-2.24, 0.78, 0.64, 0.25, 0.45], [-2.10, 0.90, 0.76, 0.18, 0.54],
		[-1.62, 0.94, 0.83, 0.16, 0.64], [-0.96, 0.95, 0.82, 0.15, 0.72],
		[-0.40, 0.95, 0.82, 0.15, 0.77], [0.45, 0.96, 0.83, 0.16, 0.82],
		[1.25, 0.97, 0.84, 0.18, 0.86], [1.88, 0.94, 0.80, 0.22, 0.89],
		[2.18, 0.86, 0.70, 0.28, 0.85], [2.28, 0.74, 0.58, 0.33, 0.74],
	], paint)
	_loft_canopy(parent, [
		[-0.50, 0.82, 0.76, 0.76, 0.79], [-0.10, 0.83, 0.60, 0.77, 1.07],
		[0.42, 0.84, 0.62, 0.79, 1.14], [0.86, 0.83, 0.58, 0.81, 1.10],
		[1.38, 0.82, 0.52, 0.83, 0.89], [1.74, 0.80, 0.60, 0.85, 0.86],
	], glass)
	_box(parent, Vector3(1.16, 0.045, 0.92), Vector3(0, 1.145, 0.36), paint)
	for side in [-1.0, 1.0]:
		_beam(parent, Vector3(side * 0.80, 0.785, -0.48), Vector3(side * 0.615, 1.08, -0.09), 0.052, carbon)
		_beam(parent, Vector3(side * 0.82, 0.845, 1.36), Vector3(side * 0.535, 1.10, 0.86), 0.07, paint)
	# roof scoop
	_box(parent, Vector3(0.30, 0.12, 0.62), Vector3(0, 1.18, 0.54), carbon)
	_box(parent, Vector3(0.20, 0.06, 0.10), Vector3(0, 1.17, 0.22), accent)
	# front
	_box(parent, Vector3(1.94, 0.045, 0.42), Vector3(0, 0.155, -2.08), carbon)
	for side in [-1.0, 1.0]:
		_box(parent, Vector3(0.26, 0.025, 0.24), Vector3(side * 0.92, 0.30, -2.10), carbon, Vector3(0, side * 0.35, side * 0.16))
		_box(parent, Vector3(0.10, 0.09, 0.52), Vector3(side * 0.955, 0.56, 0.88), carbon, Vector3(0, 0, side * 0.15))
		_box(parent, Vector3(0.07, 0.12, 2.0), Vector3(side * 0.945, 0.195, 0.0), carbon)
	_box(parent, Vector3(1.18, 0.10, 0.08), Vector3(0, 0.295, -2.215), carbon)
	_lights_front(parent, 0.61, 0.465, -2.15, 0.40, 0.042, head_mat, carbon)
	_mirrors(parent, 0.91, 0.80, -0.40, paint, carbon)
	# rear + massive wing
	_box(parent, Vector3(1.62, 0.14, 0.26), Vector3(0, 0.285, 2.17), carbon)
	for i in 5:
		_box(parent, Vector3(0.045, 0.15, 0.32), Vector3(-0.56 + float(i) * 0.28, 0.25, 2.22), carbon, Vector3(0.3, 0, 0))
	_lights_rear(parent, 0.68, 0.71, 2.275, 1.44, 0.045, tail_mat, carbon)
	for side in [-1.0, 1.0]:
		_box(parent, Vector3(0.065, 0.42, 0.10), Vector3(side * 0.60, 1.10, 2.06), carbon, Vector3(-0.18, 0, 0))
		_box(parent, Vector3(0.035, 0.22, 0.50), Vector3(side * 0.875, 1.36, 2.12), accent)
		_cyl(parent, 0.07, 0.16, Vector3(side * 0.24, 0.36, 2.25), chrome, Vector3(PI * 0.5, 0, 0))
		_cyl(parent, 0.055, 0.17, Vector3(side * 0.24, 0.36, 2.25), carbon, Vector3(PI * 0.5, 0, 0))
	_box(parent, Vector3(1.76, 0.05, 0.44), Vector3(0, 1.34, 2.13), carbon, Vector3(-0.13, 0, 0))
	_box(parent, Vector3(0.025, 0.014, 0.42), Vector3(0, 1.314, 2.24), paint)
	# stripes
	for side in [-1.0, 1.0]:
		_box(parent, Vector3(0.055, 0.012, 1.44), Vector3(side * 0.33, 0.686, -1.44), accent, Vector3(-0.085, side * 0.03, 0))

# ---------------------------------------------------------------- REEM 204
static func _build_reem(parent: Node3D, car: CarData, paint: Material, accent: Material, carbon: Material, glass: Material, chrome: Material, head_mat: Material, tail_mat: Material, reverse_mat: Material, info: Dictionary) -> void:
	_loft_hull(parent, [
		[-1.98, 0.72, 0.62, 0.28, 0.60], [-1.87, 0.82, 0.72, 0.22, 0.74],
		[-1.45, 0.84, 0.74, 0.20, 0.85], [-0.86, 0.84, 0.75, 0.19, 0.89],
		[-0.15, 0.84, 0.75, 0.19, 0.92], [0.65, 0.84, 0.75, 0.19, 0.94],
		[1.35, 0.82, 0.72, 0.21, 0.95], [1.82, 0.78, 0.68, 0.26, 0.93],
		[1.96, 0.68, 0.58, 0.32, 0.85],
	], paint)
	_loft_canopy(parent, [
		[-0.88, 0.76, 0.70, 0.88, 0.90], [-0.44, 0.78, 0.63, 0.89, 1.35],
		[0.10, 0.78, 0.66, 0.90, 1.42], [0.78, 0.78, 0.66, 0.91, 1.43],
		[1.28, 0.76, 0.64, 0.92, 1.37], [1.76, 0.74, 0.62, 0.93, 1.02],
		[1.92, 0.72, 0.64, 0.94, 0.95],
	], glass)
	# red roof + pillars
	_box(parent, Vector3(1.26, 0.045, 1.26), Vector3(0, 1.435, 0.42), accent)
	for side in [-1.0, 1.0]:
		_beam(parent, Vector3(side * 0.75, 0.90, -0.86), Vector3(side * 0.645, 1.36, -0.42), 0.052, paint)
		_beam(parent, Vector3(side * 0.77, 0.92, 0.10), Vector3(side * 0.665, 1.425, 0.10), 0.045, accent)
		_beam(parent, Vector3(side * 0.76, 0.93, 1.28), Vector3(side * 0.64, 1.38, 0.90), 0.06, accent)
	# roof spoiler at hatch top
	_box(parent, Vector3(1.36, 0.05, 0.30), Vector3(0, 1.42, 1.82), carbon, Vector3(-0.12, 0, 0))
	for side in [-1.0, 1.0]:
		_box(parent, Vector3(0.04, 0.11, 0.32), Vector3(side * 0.69, 1.40, 1.83), accent)
	# front
	_box(parent, Vector3(1.58, 0.05, 0.28), Vector3(0, 0.20, -1.92), carbon)
	_box(parent, Vector3(0.92, 0.11, 0.06), Vector3(0, 0.44, -1.965), carbon)
	_box(parent, Vector3(0.95, 0.04, 0.065), Vector3(0, 0.355, -1.95), accent)
	_lights_front(parent, 0.53, 0.67, -1.90, 0.32, 0.085, head_mat, carbon)
	_mirrors(parent, 0.79, 0.915, -0.62, accent, carbon)
	for side in [-1.0, 1.0]:
		_box(parent, Vector3(0.065, 0.12, 2.0), Vector3(side * 0.835, 0.22, 0.0), carbon)
		_box(parent, Vector3(0.025, 0.045, 2.0), Vector3(side * 0.865, 0.30, 0.0), accent)
		_box(parent, Vector3(0.026, 0.10, 0.55), Vector3(side * 0.843, 0.655, -0.95), carbon, Vector3(0.24, 0, 0))
	# rear
	_box(parent, Vector3(1.44, 0.12, 0.22), Vector3(0, 0.31, 1.88), carbon)
	_lights_rear(parent, 0.58, 0.86, 1.955, 1.16, 0.075, tail_mat, carbon)
	_box(parent, Vector3(0.30, 0.08, 0.05), Vector3(0, 0.56, 1.955), reverse_mat)
	_box(parent, Vector3(0.42, 0.16, 0.035), Vector3(0, 0.61, 1.972), accent)
	_cyl(parent, 0.055, 0.17, Vector3(0.42, 0.32, 1.94), chrome, Vector3(PI * 0.5, 0, 0))
	_cyl(parent, 0.043, 0.18, Vector3(0.42, 0.32, 1.94), carbon, Vector3(PI * 0.5, 0, 0))
	# bonnet racing stripe
	for side in [-1.0, 1.0]:
		_box(parent, Vector3(0.12, 0.012, 1.05), Vector3(side * 0.22, 0.792, -1.36), accent, Vector3(-0.10, 0, 0))

# ---------------------------------------------------------------- RIMAL 4x4
static func _build_rimal(parent: Node3D, car: CarData, paint: Material, accent: Material, carbon: Material, glass: Material, chrome: Material, head_mat: Material, tail_mat: Material, info: Dictionary) -> void:
	_loft_hull(parent, [
		[-2.18, 0.82, 0.74, 0.54, 0.95], [-2.08, 0.94, 0.84, 0.43, 1.04],
		[-1.62, 0.96, 0.88, 0.38, 1.10], [-0.92, 0.96, 0.88, 0.38, 1.14],
		[-0.34, 0.96, 0.88, 0.38, 1.16], [0.55, 0.96, 0.88, 0.38, 1.18],
		[1.26, 0.96, 0.88, 0.40, 1.18], [1.92, 0.94, 0.86, 0.44, 1.16],
		[2.16, 0.86, 0.76, 0.50, 1.08], [2.22, 0.78, 0.68, 0.54, 0.98],
	], paint)
	_loft_canopy(parent, [
		[-0.88, 0.88, 0.82, 1.13, 1.16], [-0.58, 0.90, 0.78, 1.14, 1.64],
		[-0.08, 0.90, 0.80, 1.15, 1.74], [0.72, 0.90, 0.80, 1.16, 1.74],
		[1.44, 0.90, 0.78, 1.17, 1.71], [1.86, 0.88, 0.80, 1.18, 1.28],
		[2.02, 0.86, 0.78, 1.19, 1.17],
	], glass)
	# roof panel + rack
	_box(parent, Vector3(1.54, 0.055, 1.60), Vector3(0, 1.745, 0.86), accent)
	for side in [-1.0, 1.0]:
		_beam(parent, Vector3(side * 0.88, 1.155, -0.86), Vector3(side * 0.79, 1.635, -0.58), 0.06, accent)
		_beam(parent, Vector3(side * 0.88, 1.17, 1.78), Vector3(side * 0.80, 1.70, 1.44), 0.065, accent)
		# roof rack rails
		_beam(parent, Vector3(side * 0.68, 1.88, 0.20), Vector3(side * 0.68, 1.88, 1.48), 0.045, carbon)
		for zz in [0.26, 0.88, 1.44]:
			_beam(parent, Vector3(side * 0.68, 1.76, zz), Vector3(side * 0.68, 1.88, zz), 0.04, carbon)
	for zz in [0.28, 0.66, 1.04, 1.42]:
		_beam(parent, Vector3(-0.68, 1.88, zz), Vector3(0.68, 1.88, zz), 0.04, carbon)
	# four rally lamps on rack front
	for i in 4:
		var lx: float = -0.48 + float(i) * 0.32
		_cyl(parent, 0.085, 0.10, Vector3(lx, 1.93, 0.20), carbon, Vector3(PI * 0.5, 0, 0))
		_cyl(parent, 0.07, 0.105, Vector3(lx, 1.93, 0.195), head_mat, Vector3(PI * 0.5, 0, 0))
	# bull bar & skid plate
	_box(parent, Vector3(1.86, 0.07, 0.34), Vector3(0, 0.37, -2.04), carbon)
	for side in [-1.0, 1.0]:
		_beam(parent, Vector3(side * 0.58, 0.50, -2.19), Vector3(side * 0.58, 0.95, -2.16), 0.055, carbon)
		_beam(parent, Vector3(side * 0.90, 0.44, -2.15), Vector3(side * 0.90, 0.60, -1.95), 0.06, carbon)
	for yy in [0.62, 0.80, 0.95]:
		_beam(parent, Vector3(-0.58, yy, -2.17), Vector3(0.58, yy, -2.17), 0.05, carbon)
	# wide black arches + side steps
	for side in [-1.0, 1.0]:
		for az in [car.front_axle_z, car.rear_axle_z]:
			_box(parent, Vector3(0.13, 0.10, 1.08), Vector3(side * 0.955, 0.90, az), carbon)
			_box(parent, Vector3(0.13, 0.30, 0.09), Vector3(side * 0.955, 0.72, az - 0.50), carbon)
			_box(parent, Vector3(0.13, 0.30, 0.09), Vector3(side * 0.955, 0.72, az + 0.50), carbon)
		_beam(parent, Vector3(side * 0.98, 0.42, -0.82), Vector3(side * 0.98, 0.42, 0.86), 0.07, carbon)
		_box(parent, Vector3(0.04, 0.05, 1.55), Vector3(side * 0.875, 1.04, 0.25), accent)
		_box(parent, Vector3(0.07, 0.09, 0.26), Vector3(side * 1.0, 1.32, -0.60), carbon)
		_box(parent, Vector3(0.19, 0.15, 0.12), Vector3(side * 1.04, 1.40, -0.58), accent)
	# lights
	_lights_front(parent, 0.64, 0.99, -2.055, 0.30, 0.115, head_mat, carbon)
	_lights_rear(parent, 0.64, 1.00, 2.195, 0.26, 0.19, tail_mat, carbon)
	# tailgate, spare wheel, ladder-ish rear
	_box(parent, Vector3(1.28, 0.94, 0.045), Vector3(0, 0.94, 2.20), paint)
	_cyl(parent, 0.36, 0.22, Vector3(0.12, 0.96, 2.31), chrome, Vector3(PI * 0.5, 0, 0), 0.36, 22)
	_cyl(parent, 0.36, 0.235, Vector3(0.12, 0.96, 2.32), carbon, Vector3(PI * 0.5, 0, 0), 0.36, 22)
	_cyl(parent, 0.21, 0.25, Vector3(0.12, 0.96, 2.325), paint, Vector3(PI * 0.5, 0, 0), 0.21, 16)
	_cyl(parent, 0.06, 0.27, Vector3(0.12, 0.96, 2.33), carbon, Vector3(PI * 0.5, 0, 0))
	_box(parent, Vector3(0.46, 0.10, 0.03), Vector3(0.0, 0.52, 2.23), chrome)
	_box(parent, Vector3(0.36, 0.075, 0.03), Vector3(0.0, 0.52, 2.24), carbon)
	# hood vents
	for side in [-1.0, 1.0]:
		_box(parent, Vector3(0.24, 0.025, 0.38), Vector3(side * 0.38, 1.095, -1.45), carbon, Vector3(-0.08, 0, side * 0.04))
