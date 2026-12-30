/* @layer bridge-wasm @kind data */
import { LAND_PAST } from '../../land-end/land-past';
import { LAMP_SHARE } from './lamp-share';
import { STANDS_AT } from './stands-at';

const LIVE_FRAG = `#version 300 es
precision highp float;
#define MAX_LIGHTS 28
in vec2 v_at;
out vec4 o_live;
uniform highp sampler2D u_surface;
uniform highp sampler2D u_plan;
uniform sampler2D u_shades;
uniform sampler2D u_moreShades;
uniform vec2 u_size;
uniform vec2 u_view;
uniform vec2 u_frame;
uniform int u_count;
uniform vec4 u_lights[MAX_LIGHTS];
uniform vec4 u_colors[MAX_LIGHTS];
uniform vec4 u_ways[MAX_LIGHTS];
${STANDS_AT}
${LAND_PAST}
${LAMP_SHARE}
void main() {
  vec2 area = v_at + u_view, land = folded(area, u_size);
  if (distance(area, land) > 0.6 && !isPast(v_at)) { o_live = vec4(0.5); return; }
  vec4 surface = texelFetch(u_surface, ivec2(land), 0);
  vec3 normal = vec3(surface.zw, sqrt(max(0.0, 1.0 - dot(surface.zw, surface.zw))));
  vec3 from = standsAt(land, surface);
  from.xy += area - land + normal.xy * 1.6;
  vec4 near = texture(u_shades, v_at / u_frame), more = texture(u_moreShades, v_at / u_frame);
  vec3 sum = vec3(0.0);
  for (int i = 0; i < u_count; i += 1) {
    int channel = int(u_ways[i].w);
    float shade = channel < 0 ? 0.0 : channel < 4 ? near[channel] : more[channel - 4];
    float share = u_colors[i].a > 0.5 ? -shade : 1.0 - shade;
    if (abs(share) < 0.004) continue;
    float reach = u_lights[i].w * reachAhead(from.xy - u_lights[i].xy, u_ways[i].xy, u_ways[i].z);
    sum += u_colors[i].rgb * share * lampShare(from, normal, u_lights[i].xyz, reach);
  }
  o_live = vec4(sum * 0.25 + 0.5, 1.0);
}
`;

export { LIVE_FRAG };
