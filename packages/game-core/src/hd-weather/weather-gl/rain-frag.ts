/* @layer bridge-wasm @kind logic */
import { weatherHead } from './weather-head';

const rainFrag = (isLitLinear: boolean): string => `${weatherHead(isLitLinear)}
uniform float u_share;
const vec3 DROP_COLOR = vec3(0.7, 0.82, 1.0);

struct Fall { vec2 cell; float speed; float reach; float thin; float share; float salt; };

float streaks(vec2 at, Fall fall) {
  float slant = u_push.x / 62.0;
  at.x -= at.y * slant;
  float column = floor(at.x / fall.cell.x);
  float own = hash(vec2(column, fall.salt));
  float down = at.y - u_time * fall.speed * (0.86 + 0.28 * own) + own * 977.0;
  float row = floor(down / fall.cell.y);
  vec2 dice = vec2(hash(vec2(column, row + fall.salt)), hash(vec2(row, column + fall.salt * 3.0)));
  if (dice.y > fall.share * u_rain) return 0.0;
  float across = abs((fract(at.x / fall.cell.x) - mix(0.18, 0.82, dice.x)) * fall.cell.x);
  float along = fract(down / fall.cell.y) * fall.cell.y;
  float reach = fall.reach * (0.7 + 0.6 * dice.x);
  float body = along < reach ? pow(along / reach, 1.6) * smoothstep(0.0, 1.2, reach - along) : 0.0;
  float fine = 1.0 / u_zoom;
  float wide = max(fall.thin, fine * 0.6);
  return body * smoothstep(wide + fine * 0.5, wide - fine * 0.5, across) * (fall.thin / wide);
}

float bareAt(vec3 art) {
  float top = max(art.r, max(art.g, art.b));
  return smoothstep(0.02, -0.06, (art.g - max(art.r, art.b)) / max(top, 0.05));
}

float splash(vec2 world, float bare) {
  const float CELL = 15.0;
  vec2 cell = floor(world / CELL);
  float beat = u_time / 0.4 + hash(cell + 3.0) * 7.0;
  float turn = floor(beat), age = fract(beat);
  if (hash(cell + turn * 1.7) > 0.5 * u_rain) return 0.0;
  vec2 spot = (vec2(hash(cell + turn), hash(cell.yx + turn * 2.3)) * 0.42 + 0.29) * CELL;
  vec2 off = world - cell * CELL - spot;
  if (layerAt(world - off - u_world) == 6u) return 0.0;
  float fine = 1.0 / u_zoom;
  float ring = abs(length(off * vec2(1.0, 1.9)) - mix(0.4, 3.6, age));
  float shown = smoothstep(0.42 + fine, 0.1, ring) * (1.0 - age) * (1.0 - age) * mix(0.16, 0.8, bare);
  float turned = (hash(cell + turn * 3.1) - 0.5) * 1.7;
  float hop = min(1.0, age * 2.2);
  vec2 tip = vec2(turned * 2.4, -3.4 + abs(turned) * 1.3) * hop;
  float along = clamp(dot(off, tip) / max(dot(tip, tip), 0.01), 0.25, 1.0);
  float jet = smoothstep(0.34 + fine, 0.08, length(off - tip * along)) * (1.0 - hop) * 1.5;
  vec2 bead = vec2(-turned * 1.5, -2.2) * hop + vec2(0.0, 2.6 * hop * hop);
  float drop = smoothstep(0.36 + fine, 0.1, length(off - bead)) * (1.0 - hop);
  return max(shown, max(jet, drop));
}

void main() {
  o_color = vec4(0.0);
  uint layer = layerAt(v_at);
  if (isBare(layer)) return;
  vec3 near = texture(u_picture, v_at / u_frame).rgb;
  vec2 texel = 3.0 / u_frame;
  near = max(near, texture(u_picture, v_at / u_frame + texel).rgb);
  near = max(near, texture(u_picture, v_at / u_frame - texel).rgb);
  float seen = smoothstep(0.02, 0.09, max(near.r, max(near.g, near.b))) * u_open;
  if (seen <= 0.0) return;
  vec2 world = v_at + u_world;
  float gust = 0.72 + 0.5 * noise((world - u_drift * 6.0) / vec2(120.0, 90.0));
  float rain = 0.26 * streaks(world, Fall(vec2(8.0, 47.0), 290.0, 13.0, 0.3, 0.95, 11.0));
  rain += 0.42 * streaks(world * 1.08, Fall(vec2(17.0, 83.0), 410.0, 24.0, 0.42, 0.86, 29.0));
  rain += 0.36 * streaks(world * 1.25, Fall(vec2(37.0, 170.0), 610.0, 46.0, 0.7, 0.62, 53.0));
  rain *= gust;
  float drops = layer == 6u ? 0.0 : splash(world, bareAt(texture(u_picture, v_at / u_frame).rgb)) * (layer == 2u ? 0.38 : 0.62);
  vec3 light = litAt(v_at);
  vec3 color = DROP_COLOR * (0.05 + light * 1.15);
  float veil = min(1.0, (rain + drops) * seen);
  o_color = vec4(sqrt(min(color, vec3(1.0))) * veil, veil * 0.55) * u_share;
}
`;

export { rainFrag };
