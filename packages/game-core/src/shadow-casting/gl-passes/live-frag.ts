/* @layer bridge-wasm @kind data */
import { LAND_PAST } from '../../land-end/land-past';
import { LAMP_SHARE } from './lamp-share';
import { STANDS_AT } from './stands-at';

const LIVE_FRAG = `#version 300 es
precision highp float;
#define MAX_LIGHTS 28
#define MAX_FIRES 24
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
uniform int u_fireCount;
uniform vec4 u_fires[MAX_FIRES];
uniform vec4 u_moves[MAX_FIRES];
uniform vec4 u_levels[MAX_FIRES / 4];
${STANDS_AT}
${LAND_PAST}
${LAMP_SHARE}
float breathAt(vec3 from, vec3 normal) {
  float calm = 0.012, moved = 0.012;
  for (int i = 0; i < u_fireCount; i += 1) {
    vec4 fire = u_fires[i], move = u_moves[i];
    if (distance(from.xy, fire.xy) > fire.w * 1.1 + 3.0) continue;
    float level = u_levels[i / 4][i % 4];
    calm += level * glowShare(from, normal, fire.xyz, fire.w);
    moved += level * move.w * glowShare(from, normal, fire.xyz + vec3(move.xy, 0.0), fire.w * move.z);
  }
  return clamp(moved / calm, 0.5, 1.6);
}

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
    bool fixedLamp = u_colors[i].a > 0.5;
    if (fixedLamp) share *= smoothstep(0.0, u_ways[i].y, land.y - u_ways[i].x);
    float reach = u_lights[i].w * (fixedLamp ? 1.0 : reachAhead(from.xy - u_lights[i].xy, u_ways[i].xy, u_ways[i].z));
    vec3 source = u_lights[i].xyz;
    float lit;
    if (fixedLamp && reach > 0.0) {
      vec3 bakedFrom = from + vec3(floor(land) + 0.5 - land, 0.0);
      lit = glowShare(bakedFrom, normal, source, reach) * underEaves(bakedFrom, normal, source);
      if (lit > 0.0) lit *= open(bakedFrom, source, clamp(int(distance(source.xy, bakedFrom.xy)), 30, 90));
    } else {
      lit = lampShare(from, normal, source, reach);
    }
    sum += u_colors[i].rgb * share * lit;
  }
  o_live = vec4(sum * 0.25 + 0.5, breathAt(from, normal) * 0.5);
}
`;

export { LIVE_FRAG };
