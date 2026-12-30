/* @layer bridge-wasm @kind data */
const ROOM_FRAG = `#version 300 es
precision highp float;
precision highp usampler2D;
in vec2 v_at;
out vec4 o_color;
uniform sampler2D u_picture;
uniform usampler2D u_mask;
uniform sampler2D u_marks;
uniform sampler2D u_lamps;
uniform sampler2D u_live;
uniform vec4 u_cast[49];
uniform vec4 u_castLight[49];
uniform vec4 u_drawn;
uniform vec2 u_view;
uniform vec2 u_frame;
uniform vec2 u_size;
uniform float u_zoom;
uniform float u_time;
uniform float u_strength;
uniform float u_burns;
uniform vec4 u_cone;
const vec3 AWAY = vec3(0.94, 0.95, 0.99);
const vec3 CONE_TINT = vec3(1.0, 0.87, 0.66);
const float GAIN = 0.85;
const float SPILL = 0.14;

vec3 artAt(vec2 frame) {
  vec2 texels = vec2(textureSize(u_picture, 0));
  vec2 at = frame * texels / u_frame - 0.5;
  float share = max(1.0, u_zoom * u_frame.x / texels.x);
  vec2 between = clamp((fract(at) - 0.5) * share + 0.5, 0.0, 1.0);
  return texture(u_picture, (floor(at) + 0.5 + between) / texels).rgb;
}

float topOf(vec3 color) { return max(color.r, max(color.g, color.b)); }

vec3 lampsAt(vec2 area, vec3 more) {
  float flicker = 0.95 + 0.03 * sin(u_time * 9.0) + 0.02 * sin(u_time * 23.0 + 1.7);
  vec3 sum = max(vec3(0.0), texture(u_lamps, area / u_size).rgb + more * 0.5);
  return (1.0 - exp(sum * -2.7)) * flicker;
}

vec3 burning(vec3 art, vec3 lamps) {
  float grey = dot(art, vec3(0.3, 0.55, 0.15));
  vec3 lit = art * (AWAY + lamps * GAIN) + grey * lamps * SPILL;
  vec3 more = max(lit - art, 0.0) * (1.0 - 0.72 * topOf(art));
  return min(art + more + min(lit - art, 0.0), 1.0);
}

float inCone(vec2 frame) {
  vec2 way = frame - u_cone.xy;
  float away = length(way);
  float ahead = dot(way / max(away, 0.01), u_cone.zw);
  return max(1.0 - smoothstep(8.0, 24.0, away), smoothstep(0.35, 0.75, ahead) * (1.0 - smoothstep(70.0, 135.0, away)));
}

void main() {
  vec3 art = artAt(v_at);
  uvec2 mask = texelFetch(u_mask, ivec2(clamp(v_at, vec2(0.0), u_frame - 1.0)), 0).rg;
  vec2 area = v_at + u_view;
  bool isOff = mask.r == 4u || mask.r == 5u || any(lessThan(v_at, u_drawn.xy)) || any(greaterThanEqual(v_at, u_drawn.zw));
  if (isOff || any(lessThan(area, vec2(0.0))) || any(greaterThanEqual(area, u_size))) {
    o_color = vec4(art, 1.0);
    return;
  }
  bool isSprite = mask.r == 6u && mask.g > 0u;
  vec3 more = isSprite ? u_castLight[int(mask.g)].rgb : texture(u_live, v_at / u_frame).rgb * 4.0 - 2.0;
  vec3 color = art;
  if (u_burns > 0.5) {
    vec2 place = isSprite ? vec2(area.x, u_cast[int(mask.g)].y) : area;
    float open = isSprite ? 0.92 : 1.0 - texelFetch(u_marks, ivec2(area), 0).a;
    color = burning(art, lampsAt(clamp(place, vec2(0.5), u_size - 0.5), more) * open);
  } else if (dot(u_cone.zw, u_cone.zw) > 0.5) {
    float share = inCone(v_at);
    color = art * mix(vec3(1.0), CONE_TINT, share * 0.7);
  }
  o_color = vec4(mix(art, color, u_strength), 1.0);
}
`;

export { ROOM_FRAG };
