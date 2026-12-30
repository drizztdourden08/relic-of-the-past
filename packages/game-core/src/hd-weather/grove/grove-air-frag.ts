/* @layer bridge-wasm @kind data */
import { WEATHER_HEAD } from '../weather-gl';

const GROVE_AIR_FRAG = `${WEATHER_HEAD}
uniform vec4 u_shafts[18];
uniform vec4 u_ways[18];
uniform vec3 u_sword;
uniform vec2 u_slant;
uniform float u_gather;

void main() {
  vec2 world = v_at + u_world, down = normalize(u_slant);
  vec2 over = vec2(down.y, -down.x);
  float air = 0.0, main = 0.0, ground = 0.0;
  for (int at = 0; at < 18; at += 1) {
    vec4 beam = u_shafts[at], look = u_ways[at];
    float slow = u_time * look.y;
    vec2 land = beam.xy + vec2(5.0 * sin(slow * 0.31 + look.x), 2.0 * sin(slow * 0.23 + look.x * 1.7));
    land = mix(land, u_sword.xy + (beam.xy - u_sword.xy) * 0.16, u_gather * look.z);
    float breath = 0.66 + 0.34 * sin(slow * 0.52 + look.x * 2.3) * (0.6 + 0.4 * sin(slow * 0.17 + look.x));
    if (at == 0) breath = 0.93 + 0.07 * sin(slow * 0.6);
    vec2 off = world - land;
    float up = -dot(off, down), side = dot(off, over);
    float wide = beam.z * (1.0 - 0.5 * clamp(up / 330.0, 0.0, 1.0));
    float a = side / wide;
    float body = exp(-pow(abs(a), 3.2) * 1.9);
    float thread = (at == 0 ? 0.66 : 0.5) + 0.62 * noise(vec2(a * 1.7 + look.x * 9.0, slow * 0.09)) + 0.34 * (noise(vec2(a * 4.3 + look.x * 5.0, slow * 0.15 + 7.0)) - 0.5);
    float foot = smoothstep(-wide * 0.42, wide * 0.9, up);
    float far = 0.5 + 0.62 * smoothstep(0.0, 190.0, up);
    float dusty = 0.8 + 0.34 * (noise(world / vec2(46.0, 60.0) + vec2(slow * 0.05, slow * 0.09) + look.x) - 0.5);
    float shaft = body * max(thread, 0.0) * foot * far * dusty * breath * beam.w;
    air += shaft;
    if (at == 0) main = shaft * (0.55 + 0.9 * exp(-a * a * 5.0));
    vec2 pool = off / vec2(wide * 1.16, wide * 0.62);
    float leaf = 0.72 + 0.7 * (noise(world / 9.0 + look.x * 3.0 + 0.35 * vec2(sin(u_time * 0.6), cos(u_time * 0.5))) - 0.38);
    ground += exp(-dot(pool, pool) * 1.35) * (0.45 + 0.55 * breath) * beam.w * leaf;
  }
  o_color = vec4(air, ground, main, 1.0) * 0.4;
}
`;

export { GROVE_AIR_FRAG };
