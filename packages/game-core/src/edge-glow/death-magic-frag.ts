/* @layer bridge-wasm @kind data */
const DEATH_MAGIC_FRAG = `
precision highp float;
varying vec2 v_uv;
uniform sampler2D u_game;
uniform sampler2D u_fallen;
uniform vec2 u_size;
uniform vec2 u_link;
uniform vec2 u_fallenLink;
uniform vec2 u_frame;
uniform vec4 u_state;
uniform float u_stage;
uniform float u_hasFallen;

float hash(vec2 cell) {
  return fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 cell = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(cell), hash(cell + vec2(1, 0)), f.x),
             mix(hash(cell + vec2(0, 1)), hash(cell + vec2(1, 1)), f.x), f.y);
}

void main() {
  float t = u_state.x, zoom = u_state.y, strength = u_state.z;
  float menu = step(1.0, u_state.w);
  float nativeMenu = step(2.0, u_state.w);
  if (u_stage >= 7.0 && menu == 0.0) {
    gl_FragColor = texture2D(u_game, v_uv);
    return;
  }
  vec2 point = v_uv * u_size;
  float pan = smoothstep(1.0, 2.4, zoom);
  vec2 camera = mix(u_link, vec2(0.5), pan);
  vec2 target = mix(camera, u_frame, menu) * u_size;
  vec2 p = (point - target) / min(u_size.x, u_size.y);
  vec2 q = vec2(p.x, p.y * 1.38);
  float radius = length(q);
  float angle = atan(q.y, q.x + 0.00001);
  float orbit = angle - t * 2.25 + radius * 24.0;
  float turbulence = noise(q * 11.0 + vec2(t * 0.23, -t * 0.16))
                   * 0.71 + noise(q * 25.0 - t * 0.2) * 0.29;
  float curl = 0.5 + 0.5 * cos(orbit * 3.0 + turbulence * 5.3);
  float envelope = (1.0 - smoothstep(0.06, 0.35, radius)) * smoothstep(0.005, 0.105, radius);
  float smoke = envelope * smoothstep(0.18, 0.81, 0.57 * turbulence + 0.52 * curl);
  float wisps = pow(curl, 9.0) * envelope * smoothstep(0.42, 0.78, turbulence);
  vec3 magic = smoke * vec3(0.24, 0.087, 0.38) + wisps * vec3(0.24, 0.12, 0.34);
  for (int i = 0; i < 8; i++) {
    float seed = float(i);
    float spin = seed * 2.4 + t * (1.55 - seed * 0.065);
    float distanceOut = 0.11 + seed * 0.025;
    vec2 spark = vec2(cos(spin), sin(spin)) * distanceOut;
    float d = length(q - spark);
    float flicker = 0.48 + 0.4 * sin(t * 2.3 + seed * 3.0);
    magic += flicker * (1.0 - smoothstep(0.002, 0.010, d)) * vec3(0.40, 0.21, 0.60);
  }

  vec2 zoomed = u_link + (v_uv - camera) / zoom;
  vec3 scene = texture2D(u_game, zoomed).rgb;
  // Replace the flat red backdrop during the native fade.
  float deathRed = step(0.01, scene.r) * (1.0 - step(0.01, max(scene.g, scene.b)));
  scene *= 1.0 - deathRed * step(4.0, u_stage) * (1.0 - step(6.0, u_stage));
  vec2 interior = min(zoomed, 1.0 - zoomed);
  scene *= smoothstep(0.0, 0.015, min(interior.x, interior.y));
  scene *= mix(1.0, 1.0 - smoothstep(0.04, 0.51, radius) * 0.92, strength);
  if (menu > 0.0) {
    vec2 bob = vec2(0.0, sin(t * 1.75) * 0.015);
    vec2 offset = (p - bob) / mix(2.75, 2.10, nativeMenu);
    vec3 fallen = texture2D(u_fallen, u_fallenLink + offset * min(u_size.x, u_size.y) / u_size).rgb;
    vec2 px = abs(offset) * 224.0;
    float inside = (1.0 - step(21.0, px.x)) * (1.0 - step(15.0, px.y));
    float silhouette = smoothstep(0.015, 0.105, max(fallen.r, max(fallen.g, fallen.b))) * inside * u_hasFallen;
    scene = mix(vec3(0.013, 0.008, 0.027) + magic, fallen * vec3(0.9, 0.88, 1.0), silhouette);
    magic *= 0.20;
  }
  vec3 picture = scene + strength * magic;
  if (nativeMenu > 0.0) {
    vec3 choices = texture2D(u_game, v_uv).rgb;
    picture = max(picture, choices);
  }
  gl_FragColor = vec4(picture, 1.0);
}
`;

export { DEATH_MAGIC_FRAG };
