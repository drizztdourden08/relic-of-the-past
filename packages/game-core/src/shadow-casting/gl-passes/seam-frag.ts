/* @layer bridge-wasm @kind data */
const SEAM_FRAG = `#version 300 es
precision highp float;
in vec2 v_at;
out vec4 o_mixed;
uniform highp sampler2D u_own;
uniform highp sampler2D u_besideOwn;
uniform sampler2D u_marks;
uniform sampler2D u_besideMarks;
uniform highp sampler2D u_surface;
uniform highp sampler2D u_besideSurface;
uniform vec2 u_size;
uniform vec4 u_beside;
uniform float u_share;
uniform float u_isShape;
const float REACH = 34.0;
const int ALONG = 6;

vec4 near(highp sampler2D from, vec2 at, vec2 size) { return texelFetch(from, ivec2(clamp(at, vec2(0.0), size - 1.0)), 0); }

vec3 landOf(sampler2D from, vec2 at, vec2 size) {
  vec2 inside = clamp(at, vec2(0.0), size - 1.0);
  return texelFetch(from, ivec2(inside.x, inside.y + size.y), 0).rgb;
}

float goesOn(vec2 own, vec2 there, vec2 aside, vec2 beside) {
  vec3 here = vec3(0.0), beyond = vec3(0.0);
  float faces = 0.0;
  for (int at = -ALONG; at <= ALONG; at += 1) {
    vec2 step = aside * float(at);
    here += landOf(u_marks, own + step, u_size);
    beyond += landOf(u_besideMarks, there + step, beside);
    faces += abs(sign(near(u_surface, own + step, u_size).x) - sign(near(u_besideSurface, there + step, beside).x));
  }
  float count = float(ALONG * 2 + 1);
  return (1.0 - smoothstep(0.05, 0.12, distance(here, beyond) / count)) * (1.0 - smoothstep(0.25, 0.7, faces / count));
}

void main() {
  vec2 beside = u_beside.zw - u_beside.xy;
  vec2 edge = clamp(v_at, u_beside.xy + 0.5, u_beside.zw - 0.5), own = clamp(edge, vec2(0.5), u_size - 0.5);
  float away = max(0.0, distance(v_at, edge) - 0.5);
  o_mixed = u_isShape > 0.5 ? near(u_own, v_at, u_size) : texture(u_own, v_at / u_size);
  if (away >= REACH) return;
  vec2 aside = abs(own.x - edge.x) > abs(own.y - edge.y) ? vec2(0.0, 1.0) : vec2(1.0, 0.0);
  float share = 0.5 * (1.0 - smoothstep(0.0, REACH, away)) * u_share * goesOn(own, edge - u_beside.xy, aside, beside);
  vec2 mirrored = clamp(edge * 2.0 - v_at, u_beside.xy + 0.5, u_beside.zw - 0.5) - u_beside.xy;
  if (u_isShape > 0.5) o_mixed.zw = mix(o_mixed.zw, near(u_besideOwn, mirrored, beside).zw, share);
  else o_mixed.rg = mix(o_mixed.rg, texture(u_besideOwn, mirrored / beside).rg, share);
}
`;

export { SEAM_FRAG };
