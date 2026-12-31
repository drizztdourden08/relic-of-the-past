/* @layer bridge-wasm @kind data */
import { LAMP_SHARE } from './lamp-share';
import { STANDS_AT } from './stands-at';

const LAMPS_FRAG = `#version 300 es
precision highp float;
#define MAX_LAMPS 40
#define TORCH_STEPS 90
in vec2 v_at;
out vec4 o_lamps;
uniform highp sampler2D u_surface;
uniform highp sampler2D u_plan;
uniform vec2 u_size;
uniform int u_count;
uniform vec4 u_lamps[MAX_LAMPS];
uniform vec4 u_colors[MAX_LAMPS];
uniform vec4 u_tops[MAX_LAMPS];

${STANDS_AT}
${LAMP_SHARE}
void main() {
  vec4 surface = texelFetch(u_surface, ivec2(v_at), 0);
  vec3 normal = vec3(surface.zw, sqrt(max(0.0, 1.0 - dot(surface.zw, surface.zw))));
  vec3 from = standsAt(v_at, surface);
  from.xy += normal.xy * 1.6;
  vec3 sum = vec3(0.0);
  for (int i = 0; i < u_count; i += 1) {
    if (v_at.y < u_tops[i].x) continue;
    sum += smoothstep(0.0, u_tops[i].y, v_at.y - u_tops[i].x) * u_colors[i].rgb * u_colors[i].a * lampShare(from, normal, u_lamps[i].xyz, u_lamps[i].w);
  }
  o_lamps = vec4(sum * 0.5, 1.0);
}
`;

export { LAMPS_FRAG };
