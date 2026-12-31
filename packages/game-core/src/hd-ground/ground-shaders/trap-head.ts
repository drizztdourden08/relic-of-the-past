/* @layer bridge-wasm @kind data */
const TRAP_HEAD = `#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D;
in vec2 v_at;
out vec4 o_color;
uniform usampler2D u_mask;
uniform usampler2D u_shown;
uniform sampler2D u_palette;
uniform vec4 u_lamps[16];
uniform vec4 u_trap;
uniform vec2 u_view;
uniform float u_bright;

vec3 inkOf(int ink) { return texelFetch(u_palette, ivec2(ink, 0), 0).rgb; }

vec2 lightAt(vec2 at) {
  vec2 way = vec2(-0.0035, -0.0025);
  for (int lamp = 0; lamp < 16; lamp += 1) {
    vec2 far = u_lamps[lamp].xy - at;
    way += u_lamps[lamp].z * far / (dot(far, far) + 400.0);
  }
  return normalize(way);
}

bool isTrap(ivec2 frame) {
  uvec2 owner = texelFetch(u_mask, clamp(frame, ivec2(0), textureSize(u_mask, 0) - 1), 0).rg;
  return owner.r == 6u && int(owner.g) == int(u_trap.w);
}

bool isFloor(ivec2 frame) { return texelFetch(u_mask, frame, 0).r <= 2u; }
`;

export { TRAP_HEAD };
