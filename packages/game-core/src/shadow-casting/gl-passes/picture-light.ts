/* @layer bridge-wasm @kind data */
const PICTURE_LIGHT = `
struct Spot { vec3 normal; float lit; float corner; float rim; float leaves; float glow; float water; vec3 lamps; vec4 sky; float mirror; };

float clouds(vec2 area) {
  vec2 at = (area + u_home) / 150.0 + vec2(u_time * 0.022, u_time * 0.009);
  float field = noise(at) * 0.65 + noise(at * 2.3 + 7.0) * 0.35;
  return 1.0 - u_air.y * smoothstep(0.46, 0.68, field);
}

vec2 breeze(vec2 place, float strength) {
  vec2 area = place + u_home;
  float wave = noise(area / 22.0 + vec2(u_time * 0.55, u_time * 0.2)) - 0.5;
  float ripple = noise(area / 7.0 - vec2(u_time * 0.8, 0.0)) - 0.5;
  return vec2(wave * 5.0 + ripple * 2.2, wave * 2.4 + ripple * 1.4) * strength;
}

float play(vec2 area, float leaves) {
  vec2 cell = floor(area + u_home) + 0.5;
  float wide = noise(cell / 38.0) - 0.5;
  float gust = noise(cell / vec2(46.0, 30.0) - vec2(u_time * 0.34, u_time * 0.13)) - 0.5;
  float fine = noise(cell / 2.2 + vec2(u_time * 0.4 * leaves, 0.0)) - 0.5;
  return 1.0 + wide * 0.16 + gust * 0.14 + fine * mix(0.10, 0.42, leaves);
}

float stays(vec2 area) {
  vec2 away = -normalize(u_sun.xy);
  vec2 far = u_size - area;
  vec2 ahead = vec2(away.x > 0.0 ? far.x : area.x, away.y > 0.0 ? far.y : area.y);
  vec2 behind = u_size - ahead;
  vec2 alongside = 1.0 - smoothstep(vec2(0.1), vec2(0.5), abs(away));
  vec2 share = max(1.0 - smoothstep(vec2(4.0), vec2(40.0), ahead), (1.0 - smoothstep(vec2(4.0), vec2(40.0), behind)) * alongside);
  return (1.0 - share.x) * (1.0 - share.y);
}

float riseAt(vec2 area) {
  return texelFetch(u_surface, ivec2(clamp(area, vec2(0.0), u_size - 1.0)), 0).y;
}

bool isApart(vec4 here, vec2 cell) {
  vec4 there = texelFetch(u_surface, clamp(ivec2(cell), ivec2(0), ivec2(u_size) - 1), 0);
  return abs(there.x - here.x) > 2.0 || distance(there.zw, here.zw) > 0.5;
}

vec2 ownLight(vec2 area, vec4 here) {
  vec2 cell = floor(area);
  vec2 side = sign(fract(area) - 0.5);
  vec2 inside = clamp(area, cell + 0.25, cell + 0.75);
  return vec2(
    isApart(here, cell + vec2(side.x, 0.0)) ? inside.x : area.x,
    isApart(here, cell + vec2(0.0, side.y)) ? inside.y : area.y
  );
}

vec4 skyAt(vec2 area, vec2 frame) {
  return u_doors.y > 0.5 ? texture(u_sky, frame / u_frame) : vec4(vec3(clouds(area)), 1.0);
}

Spot groundSpot(vec2 area, vec2 frame) {
  Spot spot;
  vec4 surface = texelFetch(u_surface, ivec2(area), 0);
  vec4 marks = texelFetch(u_marks, ivec2(area), 0);
  vec2 own = ownLight(area, surface);
  vec4 still = texture(u_light, own / u_size);
  vec2 moved = area + breeze(area, still.a * (0.3 + still.b * 2.0));
  bool isStill = still.a * still.b < 0.004 || own != area;
  vec4 light = isStill ? still : texture(u_light, moved / u_size);
  vec4 casts = texture(u_casts, frame / u_frame);
  spot.normal = vec3(surface.zw, sqrt(max(0.0, 1.0 - dot(surface.zw, surface.zw))));
  spot.lit = mix(1.0, light.r, stays(area)) * (1.0 - casts.r) * (1.0 - 0.8 * casts.g);
  spot.corner = light.g * (1.0 - casts.g);
  spot.leaves = marks.r;
  spot.glow = marks.g;
  spot.water = marks.b;
  vec2 back = -normalize(u_sun.xy) * -1.25;
  vec2 middle = floor(area) + 0.5;
  float drop = surface.y - 0.5 * (riseAt(middle + back) + riseAt(middle + vec2(back.x, 0.0) * 1.3));
  spot.rim = surface.x > 1.0 ? smoothstep(4.0, 14.0, drop) * light.r * (1.0 - 0.6 * marks.r) : 0.0;
  spot.lit = mix(spot.lit, 1.0, 0.3 * marks.r);
  spot.lamps = max(vec3(0.0), texture(u_lamps, area / u_size).rgb * 2.0 + texture(u_live, frame / u_frame).rgb * 4.0 - 2.0);
  spot.sky = skyAt(area, frame);
  spot.mirror = 0.0;
  if (marks.a > 0.5) {
    spot.normal = vec3(0.0, 0.0, 1.0);
    spot.lit = 1.0;
    spot.corner = 1.0;
    spot.rim = 0.0;
  }
  return spot;
}

Spot castSpot(vec2 area, vec2 frame, int number) {
  Spot spot;
  vec4 stand = u_cast[number];
  float foot = stand.y;
  float up = max(0.0, foot - area.y);
  vec2 there = vec2(area.x, foot + 0.5) / u_size;
  vec4 shade = texture(u_shade, there);
  float shadeHeight = (shade.r - shade.g) * 255.0;
  spot.normal = normalize(vec3(clamp((area.x - stand.x) / max(stand.w, 1.0), -1.0, 1.0) * 0.75, 0.45, 0.8));
  spot.lit = shade.r < 0.001 ? 1.0 : smoothstep(shadeHeight - 3.0, shadeHeight + 4.0, up + 1.0);
  spot.lit = mix(1.0, spot.lit, stays(vec2(area.x, foot)));
  spot.corner = mix(0.82, 1.0, smoothstep(0.0, 7.0, up)) * mix(1.0, texture(u_light, there).g, 0.6);
  spot.leaves = 0.0;
  spot.glow = 0.0;
  spot.water = 0.0;
  ivec2 toSun = ivec2(floor(frame) + round(normalize(u_sun.xy) * 1.2));
  uint beside = texelFetch(u_mask, clamp(toSun, ivec2(0), ivec2(u_frame) - 1), 0).g;
  spot.rim = beside == uint(number) ? 0.0 : spot.lit * 0.55;
  spot.lamps = texture(u_lamps, there).rgb * 2.0 + u_castLight[number].rgb;
  spot.sky = skyAt(vec2(area.x, foot), vec2(frame.x, foot - u_view.y));
  spot.mirror = 0.0;
  return spot;
}
`;

export { PICTURE_LIGHT };
