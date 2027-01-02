/* @layer bridge-wasm @kind data */
import { LEAF_SHADE } from './leaf-shade';
import { FEET } from './feet';

const PICTURE_LIGHT = `${FEET}${LEAF_SHADE}struct Spot { vec3 normal; float lit; float corner; float leaves; float glow; float water; vec3 lamps; vec4 sky; float mirror; float feet; float flashLit; vec3 passed; };

float clouds(vec2 area) {
  vec2 at = (area + u_home - u_skyWay) / 150.0;
  float field = noise(at) * 0.65 + noise(at * 2.3 + 7.0) * 0.35;
  return 1.0 - u_air.y * smoothstep(0.46, 0.68, field);
}

float moreWind(vec2 world) { return u_windMore > 0.0 ? u_windMore * windAt(world).z : 0.0; }

vec2 breeze(vec2 place, float strength) {
  vec2 area = place + u_home;
  float wave = noise((area - u_crownWay * 0.8) / 22.0) - 0.5;
  float ripple = noise((area - u_crownWay * 0.35) / 7.0) - 0.5;
  vec2 shift = vec2(wave * 5.0 + ripple * 2.2, wave * 2.4 + ripple * 1.4) * strength;
  float more = moreWind(area);
  return shift * (1.0 + 2.0 * more) + u_windWay * (3.2 * more * strength);
}

float play(vec2 area, float leaves) {
  vec2 cell = floor(area + u_home) + 0.5;
  float wide = noise(cell / 38.0) - 0.5;
  float gust = (noise((cell - u_crownWay) / vec2(46.0, 30.0)) - 0.5) * (1.0 + moreWind(cell));
  float fine = noise(cell / 2.2 + vec2(u_time * 0.4 * leaves, 0.0)) - 0.5;
  return 1.0 + wide * 0.16 + gust * 0.14 + fine * mix(0.10, 0.42, leaves);
}

vec2 beside(vec2 neighbour) { return u_air.w > 0.5 ? smoothstep(vec2(0.0), vec2(60.0), neighbour) : vec2(1.0); }

float stays(vec2 area, float leaves) {
  vec4 meets = u_meets * (1.0 - leaves);
  vec2 away = -normalize(u_sun.xy);
  vec2 far = u_size - area;
  vec2 ahead = vec2(away.x > 0.0 ? far.x : area.x, away.y > 0.0 ? far.y : area.y);
  vec2 behind = u_size - ahead;
  vec2 alongside = 1.0 - smoothstep(vec2(0.1), vec2(0.5), abs(away));
  vec2 before = beside(-u_view - u_drawn.xy) * (1.0 - meets.xy), after = beside(u_drawn.zw + u_view - u_size) * (1.0 - meets.zw);
  vec2 aheadBeside = mix(before, after, greaterThan(away, vec2(0.0))), behindBeside = mix(after, before, greaterThan(away, vec2(0.0)));
  vec2 share = max((1.0 - smoothstep(vec2(4.0), vec2(40.0), ahead)) * aheadBeside, (1.0 - smoothstep(vec2(4.0), vec2(40.0), behind)) * alongside * behindBeside);
  return (1.0 - share.x) * (1.0 - share.y);
}

bool isApart(vec4 here, vec2 cell) {
  vec4 there = texelFetch(u_surface, clamp(ivec2(cell), ivec2(0), ivec2(u_size) - 1), 0);
  return abs(there.x - here.x) > 2.0 || distance(there.zw, here.zw) > 0.3;
}

vec2 ownLight(vec2 area, vec4 here) {
  vec2 cell = floor(area);
  vec2 side = sign(fract(area) - 0.5);
  vec2 inside = clamp(area, cell + 0.25, cell + 0.75);
  if (isApart(here, cell + side)) return inside;
  return vec2(
    isApart(here, cell + vec2(side.x, 0.0)) ? inside.x : area.x,
    isApart(here, cell + vec2(0.0, side.y)) ? inside.y : area.y
  );
}

vec4 leafLight(vec2 area, vec4 here) {
  vec2 middle = floor(area) + 0.5;
  vec4 calm = texture(u_light, middle / u_size);
  vec2 shift = breeze(middle, calm.a * (0.3 + calm.b * 2.0));
  vec2 goal = floor(middle + shift);
  if (calm.a * calm.b < 0.004 || isApart(here, goal)) return texture(u_light, ownLight(area, here) / u_size);
  vec2 moved = area + shift;
  vec2 from = isApart(here, floor(moved)) ? clamp(moved, goal + 0.25, goal + 0.75) : ownLight(moved, here);
  return texture(u_light, from / u_size);
}

vec4 skyAt(vec2 area, vec2 frame) {
  return u_doors.y > 0.5 ? texture(u_sky, frame / u_frame) : vec4(vec3(clouds(frame + u_view)), 1.0);
}

Spot groundSpot(vec2 area, vec2 frame) {
  Spot spot;
  vec4 surface = texelFetch(u_surface, ivec2(area), 0);
  vec4 marks = texelFetch(u_marks, ivec2(area), 0);
  vec4 light = leafLight(area, surface);
  vec4 casts = texture(u_casts, frame / u_frame);
  spot.normal = vec3(surface.zw, sqrt(max(0.0, 1.0 - dot(surface.zw, surface.zw))));
  spot.lit = mix(1.0, light.r, stays(area, marks.r) * u_parts.x) * (1.0 - casts.r) * (1.0 - 0.8 * casts.g);
  spot.corner = mix(1.0, light.g, u_parts.x) * (1.0 - casts.g);
  spot.leaves = marks.r;
  spot.glow = glowOf(marks.g);
  spot.feet = max(casts.a, feetOf(marks.g, 0.0) * u_landFeet) * u_parts.y;
  spot.water = marks.b;
  spot.lit = mix(spot.lit, 1.0, 0.3 * marks.r);
  vec4 live = texture(u_live, frame / u_frame);
  spot.lamps = max(vec3(0.0), texture(u_lamps, area / u_size).rgb * 4.0 * live.a + live.rgb * 4.0 - 2.0);
  spot.sky = skyAt(area, frame);
  spot.flashLit = topOf(u_flash) > 0.0 ? texture(u_flashLight, ownLight(area, surface) / u_size).r * (1.0 - casts.b) : 1.0;
  vec3 passed = surface.x > 1.0 ? vec3(0.0) : texture(u_tint, (area - u_view) / u_frame).rgb;
  spot.passed = passed * (1.0 - spot.lit);
  spot.mirror = 0.0;
  if (marks.a > 0.5) {
    spot.normal = vec3(0.0, 0.0, 1.0);
    spot.lit = 1.0;
    spot.corner = 1.0;
    spot.feet = 0.0;
    spot.lamps = vec3(0.0);
  }
  return spot;
}

Spot openSpot(vec2 area, vec2 frame) {
  return Spot(vec3(0.0, 0.0, 1.0), 1.0, 1.0, 0.0, 0.0, 0.0, vec3(0.0), skyAt(area, frame), 0.0, 0.0, 1.0, vec3(0.0));
}

Spot airSpot(vec2 area, vec2 frame) {
  Spot spot = openSpot(area, frame);
  spot.normal = normalize(vec3(0.0, 0.45, 0.8));
  spot.lamps = texture(u_lamps, area / u_size).rgb * 4.0 * texture(u_live, frame / u_frame).a;
  return spot;
}

Spot castSpot(vec2 area, vec2 frame, int number) {
  Spot spot;
  vec4 stand = u_cast[number];
  float foot = stand.y;
  float up = max(0.0, foot - area.y);
  vec2 there = vec2(area.x, foot + 0.5) / u_size;
  vec4 shade = texture(u_shade, there);
  vec3 heights = shade.rgb * 255.0 - 64.0;
  float receiver = up + 1.0;
  float depth = min(receiver - heights.g, heights.b - receiver);
  spot.normal = normalize(vec3(clamp((area.x - stand.x) / max(stand.w, 1.0), -1.0, 1.0) * 0.75, 0.45, 0.8));
  float solid = smoothstep(heights.r - 3.0, heights.r + 4.0, receiver);
  float foliage = smoothstep(-2.0, 2.0, depth) * leafShade(depth);
  spot.lit = solid * (1.0 - foliage);
  spot.lit = mix(1.0, spot.lit, stays(vec2(area.x, foot), 0.0) * u_parts.x);
  spot.corner = mix(0.82, 1.0, smoothstep(0.0, 7.0, up)) * mix(1.0, texture(u_light, there).g, 0.6 * u_parts.x);
  spot.leaves = 0.0;
  spot.glow = 0.0;
  spot.feet = 0.0;
  spot.water = 0.0;
  spot.lamps = texture(u_lamps, there).rgb * 4.0 * texture(u_live, frame / u_frame).a + u_castLight[number].rgb;
  spot.sky = skyAt(vec2(area.x, foot), vec2(frame.x, foot - u_view.y));
  spot.flashLit = 1.0;
  spot.passed = vec3(0.0);
  spot.mirror = 0.0;
  return spot;
}
`;

export { PICTURE_LIGHT };
