/* @layer bridge-wasm @kind logic */
import { weatherHead } from './weather-head';

const MIST_MAIN = `
uniform float u_share;
uniform float u_mist;
uniform vec3 u_mistColor;
const float THICKEST = 0.42;

float mistField(vec2 at) {
  return noise(at) * 0.54 + noise(at * 2.07 + 5.3) * 0.28 + noise(at * 4.3 + 1.7) * 0.18;
}

float mistLayer(vec2 frame, vec4 sheet) {
  vec2 at = (frame + u_world * sheet.y - u_drift * sheet.z) / vec2(sheet.x, sheet.x * 0.46);
  at += 0.5 * vec2(noise(at * 0.8 + u_time * 0.021), noise(at.yx * 0.8 - u_time * 0.017)) + sheet.w;
  return smoothstep(0.42, 0.76, mistField(at));
}

void main() {
  o_color = vec4(0.0);
  uint layer = layerAt(v_at);
  if (isBare(layer)) return;
  float low = mistLayer(v_at, vec4(150.0, 1.0, 0.7, 0.0));
  float middle = mistLayer(v_at, vec4(230.0, 1.12, 1.1, 13.0));
  float high = mistLayer(v_at, vec4(340.0, 1.3, 1.7, 29.0));
  float standing = layer == 6u ? 0.55 : layer == 2u ? 0.75 : 1.0;
  float thick = 0.07 + 0.2 * low * standing + 0.16 * middle * mix(1.0, standing, 0.5) + 0.12 * high;
  float veil = min(THICKEST, thick) * u_mist * u_open * u_share;
  vec3 light = litAt(v_at);
  vec3 color = sqrt(min(vec3(1.0), u_mistColor * (0.35 + light * 0.75))) * (0.9 + 0.1 * middle);
  float grain = (hash(floor(v_at * 3.0)) - 0.5) / 255.0;
  o_color = vec4(color * veil + grain, veil);
}
`;

const mistFrag = (isWithLight: boolean): string => `${weatherHead(isWithLight)}${MIST_MAIN}`;

export { mistFrag };
