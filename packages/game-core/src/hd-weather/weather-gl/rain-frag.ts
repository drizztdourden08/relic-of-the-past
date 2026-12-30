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

float splash(vec2 world) {
  const float CELL = 15.0;
  vec2 cell = floor(world / CELL);
  float beat = u_time / 0.4 + hash(cell + 3.0) * 7.0;
  float turn = floor(beat), age = fract(beat);
  if (hash(cell + turn * 1.7) > 0.5 * u_rain) return 0.0;
  vec2 spot = (vec2(hash(cell + turn), hash(cell.yx + turn * 2.3)) * 0.42 + 0.29) * CELL;
  vec2 off = world - cell * CELL - spot;
  if (layerAt(world - off - u_world) == 6u) return 0.0;
  float fine = 1.0 / u_zoom;
  float ring = abs(length(off * vec2(1.0, 1.9)) - mix(0.5, 3.9, age));
  float shown = smoothstep(0.5 + fine, 0.12, ring) * (1.0 - age) * (1.0 - age) * 0.8;
  float hop = 5.4 * age * (1.0 - age) * 4.0;
  vec2 one = off - vec2(1.0 + 2.6 * age, -hop * 0.6);
  vec2 two = off - vec2(-0.8 - 2.2 * age, -hop * 0.45);
  float drops = max(smoothstep(0.62, 0.22, length(one)), smoothstep(0.56, 0.2, length(two)));
  return max(shown, drops * (1.0 - age));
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
  float rain = 0.26 * streaks(world, Fall(vec2(8.0, 47.0), 290.0, 13.0, 0.3, 0.8, 11.0));
  rain += 0.42 * streaks(world * 1.08, Fall(vec2(17.0, 83.0), 410.0, 24.0, 0.42, 0.72, 29.0));
  rain += 0.36 * streaks(world * 1.25, Fall(vec2(37.0, 170.0), 610.0, 46.0, 0.7, 0.62, 53.0));
  rain *= gust;
  float drops = layer == 6u ? 0.0 : splash(world) * (layer == 2u ? 0.38 : 0.62);
  vec3 light = litAt(v_at);
  vec3 color = DROP_COLOR * (0.05 + light * 1.15);
  float veil = min(1.0, (rain + drops) * seen);
  o_color = vec4(sqrt(min(color, vec3(1.0))) * veil, veil * 0.55) * u_share;
}
`;

export { rainFrag };
