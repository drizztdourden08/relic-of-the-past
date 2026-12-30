/* @layer bridge-wasm @kind data */
import { CANOPY_LIGHT } from './canopy-light';
import { WEATHER_HEAD } from './weather-head';

const STORM_LIGHT_FRAG = `${WEATHER_HEAD}${CANOPY_LIGHT}
uniform vec3 u_night;
uniform vec3 u_lampColor;
uniform vec4 u_lamp;
uniform float u_dark;
uniform float u_mist;
uniform float u_thick;
uniform vec3 u_crownShade;
uniform vec3 u_gloomColor;
uniform float u_gloom;

const vec3 FLASH_COLOR = vec3(0.86, 0.93, 1.06);

void main() {
  vec2 world = v_at + u_world;
  vec2 drift = u_drift * 1.7;
  float bank = noise((world - drift) / 170.0) * 0.65 + noise((world - drift * 1.3) / 74.0 + 5.0) * 0.35;
  vec3 light = mix(vec3(1.0), u_night * (0.78 + 0.44 * bank), u_dark);
  light *= mix(1.0, 1.0 - 0.3 * u_thick, u_mist);
  if (u_canopy > 0.0) {
    vec2 roof = canopyRoof(world);
    light *= mix(vec3(1.0), mix(u_crownShade, vec3(1.08, 1.03, 0.9), roof.x) * (1.0 - 0.2 * roof.y), u_canopy);
  }
  light *= mix(vec3(1.0), u_gloomColor * (0.9 + 0.2 * bank), u_gloom);
  vec2 off = v_at / u_frame - 0.5;
  light *= 1.0 - 0.34 * u_dark * smoothstep(0.1, 0.62, dot(off, off) * 1.6);
  float side = clamp(0.78 + 0.5 * off.x * u_flash.w - 0.36 * off.y, 0.35, 1.1);
  light += FLASH_COLOR * u_flash.x * side * (0.72 + 0.34 * bank);
  vec2 away = (v_at - u_lamp.xy) * vec2(1.0, 1.18);
  float near = clamp(1.0 - length(away) / max(u_lamp.z, 1.0), 0.0, 1.0);
  light += u_lampColor * u_lamp.w * near * near * (3.0 - 2.0 * near);
  float grain = (hash(floor(v_at * 3.0)) - 0.5) / 255.0;
  o_color = vec4(sqrt(clamp(light, 0.0, 2.0) * 0.5) + grain, 1.0);
}
`;

export { STORM_LIGHT_FRAG };
