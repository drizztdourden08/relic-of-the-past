/* @layer bridge-wasm @kind data */
import { AIR_CAST } from '../../shadow-casting/gl-passes';
const FIRE_COMMON_GLSL = `#version 300 es
precision highp float;
precision highp usampler2D;
in vec2 v_at;
flat in vec4 v_root;
flat in vec4 v_box;
flat in vec4 v_shape;
flat in vec4 v_bed;
flat in vec4 v_hot;
flat in vec4 v_slot;
out vec4 o_color;
uniform sampler2D u_picture;
uniform sampler2D u_pieces;
uniform usampler2D u_mask;
uniform vec4 u_cast[49];
uniform vec2 u_view;
uniform vec2 u_frame;
uniform vec4 u_drawn;
uniform float u_time;
uniform float u_strength;
uniform float u_iris;
uniform float u_simple;
uniform ivec2 u_counts;

float hash(vec2 at) { return fract(sin(dot(at, vec2(127.1, 311.7))) * 43758.5453); }

float noise(vec2 at) {
  vec2 cell = floor(at), part = fract(at);
  part = part * part * (3.0 - 2.0 * part);
  return mix(mix(hash(cell), hash(cell + vec2(1.0, 0.0)), part.x), mix(hash(cell + vec2(0.0, 1.0)), hash(cell + vec2(1.0, 1.0)), part.x), part.y);
}

float seedOf() { return fract(dot(v_root.xy, vec2(0.0731, 0.1193))) * 40.0; }

int coverOf() { return int(floor(v_shape.z)); }

float topOf(vec3 color) { return max(color.r, max(color.g, color.b)); }

vec3 tinted(vec3 color) { return min(color * v_hot.rgb / vec3(0.84, 0.68, 0.2), 1.0); }

vec2 local(vec2 way) {
  int turn = int(v_root.z + 0.5);
  if (turn == 1) return vec2(way.y, way.x);
  if (turn == 2) return vec2(way.x, way.y);
  if (turn == 3) return vec2(way.y, -way.x);
  return vec2(way.x, -way.y);
}

bool isInside(vec2 at, vec4 box) { return at.x > box.x && at.x < box.z && at.y > box.y && at.y < box.w; }

bool isHidden(vec2 cell) {
  vec2 seen = cell - u_view;
  if (any(lessThan(seen, u_drawn.xy)) || any(greaterThanEqual(seen, u_drawn.zw))) return true;
  uvec2 mask = texelFetch(u_mask, ivec2(clamp(floor(seen), vec2(0.0), u_frame - 1.0)), 0).rg;
  if (mask.r == 4u || mask.r == 5u) return true;
  return mask.r == 6u && (mask.g == 0u || mask.g == ${AIR_CAST} || u_cast[int(mask.g)].y > v_shape.w);
}

bool isPot(vec2 cell) {
  vec2 at = local(cell - v_root.xy);
  return length((at - vec2(0.0, 7.6)) / vec2(6.1, 6.0)) < 1.0 || at.y > 6.2;
}

bool mayBurn(vec2 cell, vec3 art) {
  vec2 at = local(cell - v_root.xy);
  int cover = coverOf();
  if (cover == 1) return topOf(art) < 0.25 && !isPot(cell) && at.y < 4.6 && at.y > -1.0;
  if (cover == 2) return !(art.r > art.g * 1.05 && topOf(art) > 0.36 && at.y < 3.5 + 4.0 * hash(vec2(floor(cell.x), seedOf())));
  if (cover == 4) return cell.y < v_bed.y + 1.0 || ((isInside(cell, v_bed) || isInside(cell, v_slot)) && topOf(art) < 0.45);
  return at.y > -0.8;
}
`;

export { FIRE_COMMON_GLSL };
