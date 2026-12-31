/* @layer bridge-wasm @kind data */
import { GLOW_PX } from './petal-glow.constants';

const PETAL_GLOW_FRAG = `#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D;
flat in vec3 v_light;
out vec4 o_color;
uniform vec2 u_frame;
uniform float u_zoom;
uniform usampler2D u_mask;
const uint HUD = 4u;
const uint GAP = 5u;

void main() {
  ivec2 at = ivec2(gl_FragCoord.x / u_zoom, u_frame.y - gl_FragCoord.y / u_zoom);
  uint layer = texelFetch(u_mask, clamp(at, ivec2(0), textureSize(u_mask, 0) - 1), 0).r;
  if (layer == HUD || layer == GAP) discard;
  vec2 away = (gl_PointCoord - 0.5) * ${GLOW_PX * 2}.0;
  float far = length(away) / ${GLOW_PX}.0, core = max(abs(away.x), abs(away.y)) < 0.5 ? 0.55 : 0.0;
  float halo = far < 0.35 ? mix(0.30, 0.10, far / 0.35) : mix(0.10, 0.0, min(1.0, (far - 0.35) / 0.65));
  o_color = vec4(v_light * (halo + core), 0.0);
}
`;

export { PETAL_GLOW_FRAG };
