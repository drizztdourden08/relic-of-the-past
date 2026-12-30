/* @layer bridge-wasm @kind logic */
import { RAIN_FALL } from './rain-fall';
import { ROOF_DROPS } from './roof-drops';
import { SPLASH } from './splash';
import { weatherHead } from './weather-head';
import { WET_POOLS } from './wet-pools';

const RAIN_MAIN = `
const vec3 DROP_COLOR = vec3(0.74, 0.85, 1.0);

float seenAt(vec2 at) {
  vec2 beside = 3.0 / u_frame;
  vec3 near = max(texture(u_picture, at).rgb, max(texture(u_picture, at + beside).rgb, texture(u_picture, at - beside).rgb));
  return smoothstep(0.02, 0.09, max(near.r, max(near.g, near.b))) * u_open;
}

void main() {
  o_color = vec4(0.0);
  uint layer = layerAt(v_at);
  if (isBare(layer)) return;
  float seen = seenAt(v_at / u_frame);
  if (seen <= 0.0) return;
  vec3 light = litAt(v_at);
  float bright = max(light.r, max(light.g, light.b));
  float rain = rainFall(v_at) * (0.72 + 0.9 * smoothstep(0.08, 0.7, bright));
  float drops = layer == 6u ? 0.0 : splash(v_at + u_world) * (layer == 2u ? 0.34 : 0.7);
  if (HAS_HEIGHTS && u_eaves > 0.0) drops = max(drops, 0.8 * eaveDrops(v_at));
  float veil = min(1.0, (rain + drops) * seen);
  vec3 color = DROP_COLOR * (0.1 + 0.62 * (1.0 - exp(-2.6 * light)));
  o_color = vec4(sqrt(min(color, vec3(1.0))) * veil, veil * 0.5) * u_share;
}
`;

const rainFrag = (isWithLight: boolean): string => [
  weatherHead(isWithLight), 'uniform float u_share;', 'uniform float u_eaves;', `const bool HAS_HEIGHTS = ${String(isWithLight)};`,
  WET_POOLS, RAIN_FALL, SPLASH,
  isWithLight ? ROOF_DROPS : '', `float eaveDrops(vec2 frame) { return ${isWithLight ? 'roofDrops(frame)' : '0.0'}; }`, RAIN_MAIN,
].join('\n');

export { rainFrag };
