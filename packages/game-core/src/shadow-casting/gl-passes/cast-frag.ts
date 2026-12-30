/* @layer bridge-wasm @kind data */
const CAST_FRAG = `#version 300 es
precision highp float;
precision highp usampler2D;
in vec2 v_at;
out vec4 o_shade;
uniform highp sampler2D u_surface;
uniform usampler2D u_mask;
uniform sampler2D u_picture;
uniform vec4 u_body;
uniform vec2 u_frame;
uniform float u_isTint;
uniform vec2 u_view;
uniform vec2 u_size;
uniform vec3 u_sun;
uniform vec4 u_foot;
uniform vec2 u_facing;
uniform uint u_cast;
uniform float u_share;
uniform float u_isLamp;
uniform float u_isWhole;
uniform vec3 u_lamp;
const vec2 TAPS[9] = vec2[9](
  vec2(0.0), vec2(0.9, 0.1), vec2(-0.8, 0.4), vec2(0.2, -0.9), vec2(-0.3, 0.9),
  vec2(0.6, 0.7), vec2(-0.7, -0.6), vec2(0.5, -0.5), vec2(-0.1, 0.4)
);

float covered(vec2 at) {
  ivec2 cell = ivec2(floor(at));
  ivec2 limit = textureSize(u_mask, 0);
  if (cell.x < 0 || cell.y < 0 || cell.x >= limit.x || cell.y >= limit.y) return 0.0;
  return texelFetch(u_mask, cell, 0).g == u_cast ? 1.0 : 0.0;
}

vec3 bodyColor() {
  vec3 sum = vec3(0.0);
  float count = 0.001;
  for (int i = 0; i < 20; i += 1) {
    vec2 at = u_body.xy + u_body.zw * (vec2(float(i % 4), float(i / 4)) + 0.5) / vec2(4.0, 5.0);
    vec3 color = texture(u_picture, (floor(at) + 0.5) / u_frame).rgb;
    float counts = covered(at) * step(0.25, max(color.r, max(color.g, color.b)));
    sum += color * counts;
    count += counts;
  }
  vec3 color = sum / count;
  float most = max(color.r, max(color.g, color.b)), least = min(color.r, min(color.g, color.b));
  return color * (0.14 + 0.4 * (most - least) / max(most, 0.01));
}

void main() {
  vec2 area = v_at + u_view;
  if (any(lessThan(area, vec2(0.0))) || any(greaterThanEqual(area, u_size))) discard;
  vec4 surface = texelFetch(u_surface, ivec2(area), 0);
  vec3 at = vec3(area.x, area.y + surface.x, surface.y);
  vec2 way = u_foot.xy - at.xy;
  float turn = u_sun.y * u_facing.x - u_sun.x * u_facing.y;
  float along = (way.y * u_facing.x - way.x * u_facing.y) / turn;
  float across = (u_sun.x * way.y - u_sun.y * way.x) / turn;
  float step = at.z - u_foot.z;
  float up = sign(step) * max(0.0, abs(step) - 7.0) + (u_isLamp > 0.5 ? u_lamp.x * along / max(along + u_lamp.y, 1.0) : along * u_sun.z) / u_lamp.z;
  vec2 middle = vec2(u_foot.x + across - u_view.x, u_foot.y - up - u_view.y);
  float blur = 0.45 + max(along, 0.0) * 0.05;
  float shade = 0.0;
  for (int i = 0; i < 9; i += 1) shade += covered(middle + TAPS[i] * blur);
  shade *= along < -0.5 ? 0.0 : (1.0 / 9.0) * (1.0 - smoothstep(90.0, 170.0, along));
  if (u_isTint > 0.5) {
    if (shade < 0.06) discard;
    o_shade = vec4(bodyColor(), 1.0);
    return;
  }
  float touch = length((at.xy - u_foot.xy) / vec2(u_foot.w * 0.62, u_foot.w * 0.36));
  float contact = 0.85 * (1.0 - smoothstep(0.3, 1.05, touch)) * (1.0 - smoothstep(1.0, 5.0, max(0.0, abs(step) - 5.0)));
  o_shade = u_isWhole > 0.5 ? vec4(max(shade, contact * 0.7) * u_share) : vec4(shade * u_share, contact * u_share, 0.0, 1.0);
}
`;

export { CAST_FRAG };
