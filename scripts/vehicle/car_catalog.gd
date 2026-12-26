class_name CarCatalog
extends RefCounted
## Original vehicle catalogue. All names, designs and setups are original works.

const ORDER := ["falcon_s", "reem_204", "rimal_4x4", "nasr_x"]
const PATHS := {
	"falcon_s": "res://resources/cars/falcon_s.tres",
	"reem_204": "res://resources/cars/reem_204.tres",
	"rimal_4x4": "res://resources/cars/rimal_4x4.tres",
	"nasr_x": "res://resources/cars/nasr_x.tres",
}

static func load_car(car_id: String) -> CarData:
	if not PATHS.has(car_id):
		car_id = "falcon_s"
	var res = load(PATHS[car_id])
	return res as CarData

static func all() -> Array:
	var arr: Array = []
	for id in ORDER:
		arr.append(load_car(id))
	return arr

static func display_name(car_id: String) -> String:
	return load_car(car_id).name_ar
