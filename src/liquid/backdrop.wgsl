// Transparent backdrop: the portfolio uses the black-hole WebGPU canvas as the
// page background behind this liquid layer. The original demo drew a lit grid
// floor here; we keep the same uniform/binding contract so the pipeline stays
// unchanged, but output transparency so the black hole shows through.

struct Backdrop {
  viewport: vec2f,
  time: f32,
  dim: f32,
  dpr: f32,
}

@group(0) @binding(0) var<uniform> backdrop: Backdrop;

@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  _ = backdrop.viewport;
  _ = backdrop.time;
  _ = backdrop.dim;
  _ = backdrop.dpr;
  return vec4f(0.0, 0.0, 0.0, 0.0);
}
