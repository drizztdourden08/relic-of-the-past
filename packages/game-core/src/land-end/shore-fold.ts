/* @layer bridge-wasm @kind data */
const SHORE_FOLD = `
uniform vec4 u_shore[2];

vec4 shoreOf(int at) {
  vec4 shore = u_shores < 1.5 ? u_drawn : u_shore[at];
  return vec4(max(shore.xy, u_drawn.xy), min(shore.zw, u_drawn.zw));
}

vec2 beyondShore(vec2 frame, vec4 shore) { return max(vec2(0.0), max(shore.xy - frame, frame - shore.zw)); }

float shoreShare(vec2 frame, int at) {
  if (u_shores < 1.5) return at == 0 ? 1.0 : 0.0;
  vec4 shore = shoreOf(at);
  vec2 past = beyondShore(frame, shore);
  if (any(lessThan(shore.zw - shore.xy, vec2(4.0))) || max(past.x, past.y) <= 0.0) return 0.0;
  return 1.0 / (dot(past, past) + 9.0);
}
`;

export { SHORE_FOLD };
