/* @layer bridge-wasm @kind data */
const PRESS_FRAG = `#version 300 es
precision highp float;
in vec2 v_at;
out vec4 o_color;
uniform sampler2D u_from;
uniform vec2 u_window;
uniform vec2 u_before;
uniform vec2 u_cells;
uniform float u_cell;
uniform vec4 u_feet[24];
uniform vec4 u_ways[24];
const float PULL = 0.0009;
const float DRAG = 0.042;
const float ASIDE = 9.0;
const float ALONG = 2.0;
const float DEPTH = 0.62;

vec4 pushedAt(vec2 world, vec4 state) {
  for (int at = 0; at < 24; at += 1) {
    vec4 foot = u_feet[at];
    if (foot.z <= 0.0) break;
    vec2 way = (world - foot.xy) / vec2(foot.z, foot.z * DEPTH);
    float reach = length(way);
    if (reach >= 1.0) continue;
    vec2 aside = reach > 0.05 ? way / reach : vec2(1.0, 0.0);
    vec2 goal = aside * ASIDE + u_ways[at].xy * ALONG;
    float hold = foot.w * smoothstep(1.0, 0.45, reach);
    state = vec4(mix(state.xy, goal, hold), state.zw * (1.0 - hold));
  }
  return state;
}

void main() {
  vec2 cell = u_window + mod(floor(v_at) - u_window, u_cells), known = cell - u_before;
  bool isNew = any(lessThan(known, vec2(0.0))) || any(greaterThanEqual(known, u_cells));
  vec4 state = isNew ? vec4(0.0) : texelFetch(u_from, ivec2(floor(v_at)), 0);
  state.zw += -PULL * state.xy - DRAG * state.zw;
  state.xy += state.zw;
  o_color = pushedAt((cell + 0.5) * u_cell, state);
}
`;

export { PRESS_FRAG };
