/* @layer bridge-wasm @kind data */
const RAIN_FALL = `
struct Fall { vec2 cell; float speed; float reach; float thin; float share; float salt; float near; };
const float STEADY_SLANT = 0.3;
const float MOST_SLANT = 0.62;

float slantOf(float push) {
  return sign(push) * clamp(abs(push) * 0.0242 - 0.15, 0.0, MOST_SLANT);
}

float streaks(vec2 frame, Fall fall) {
  vec2 at = (frame + u_world) * fall.near;
  float steady = u_push.x < 0.0 ? -STEADY_SLANT : STEADY_SLANT, sway = slantOf(u_push.x) - steady;
  at.x -= at.y * steady + (frame.y - u_frame.y * 0.5) * sway * fall.near;
  float column = floor(at.x / fall.cell.x);
  float own = hash(vec2(column, fall.salt));
  float down = at.y - u_time * fall.speed * (0.86 + 0.28 * own) + own * 977.0;
  float row = floor(down / fall.cell.y);
  vec2 dice = vec2(hash(vec2(column, row + fall.salt)), hash(vec2(row, column + fall.salt * 3.0)));
  if (dice.y > fall.share * u_rain) return 0.0;
  float across = abs((fract(at.x / fall.cell.x) - mix(0.18, 0.82, dice.x)) * fall.cell.x);
  float along = fract(down / fall.cell.y) * fall.cell.y;
  float reach = fall.reach * (0.7 + 0.6 * dice.x);
  float body = along < reach ? pow(along / reach, 1.4) * smoothstep(0.0, 1.2, reach - along) : 0.0;
  float fine = 1.0 / u_zoom;
  float wide = max(fall.thin, fine * 0.6);
  return body * smoothstep(wide + fine * 0.5, wide - fine * 0.5, across) * (fall.thin / wide);
}

float rainFall(vec2 frame) {
  vec2 sheet = (frame + u_world - u_drift * 7.0) / vec2(130.0, 100.0);
  float gust = 0.55 + 0.95 * smoothstep(0.25, 0.8, noise(sheet));
  float rain = 0.34 * streaks(frame, Fall(vec2(7.0, 41.0), 290.0, 14.0, 0.34, 0.95, 11.0, 1.0));
  rain += 0.52 * streaks(frame, Fall(vec2(13.0, 71.0), 410.0, 26.0, 0.46, 0.9, 29.0, 1.08));
  rain += 0.46 * streaks(frame, Fall(vec2(29.0, 150.0), 610.0, 50.0, 0.74, 0.72, 53.0, 1.25));
  return rain * gust;
}
`;

export { RAIN_FALL };
