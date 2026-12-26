shader_type spatial;
render_mode unshaded, blend_mix, depth_draw_never, cull_disabled;

void fragment() {
	vec2 p = UV * 2.0 - 1.0;
	p.x *= 1.15;
	float d = length(p);
	float a = smoothstep(0.72, 0.18, d) * 0.68;
	ALBEDO = vec3(0.0, 0.0, 0.0);
	ALPHA = a;
}
