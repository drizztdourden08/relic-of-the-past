/* @layer bridge-wasm @kind data */
const OVERHEAD = `
const int ROOF_RINGS = 7;
const vec2 ROOF_NEARS = vec2(0.42, 1.6);
const float ROOM_ROOF = 1.5;
const float ROOF_LEANS = 3.0;
const float ROOF_TAKES = 0.62;

float roofed(vec3 from) {
  float closed = 0.0;
  vec2 middle = from.xy + u_sun.xy * ROOF_LEANS;
  for (int side = 0; side < SIDES; side += 1) {
    float turn = (float(side) + 0.25) * 6.28318 / float(SIDES);
    vec2 toward = vec2(cos(turn), sin(turn));
    float inner = 0.0;
    for (int ring = 0; ring < ROOF_RINGS; ring += 1) {
      float outer = inner * 1.55 + 3.0;
      vec4 there = planAt(middle + toward * (inner + outer) * 0.5);
      float high = there.g - from.z;
      float isOver = smoothstep(0.2, 0.8, there.b - there.g) * smoothstep(1.0, 4.0, high) * (1.0 - there.a);
      float near = pow(max(high, 1.0) * mix(ROOF_NEARS.x, ROOF_NEARS.y, u_tellsRoof), 2.0);
      closed += isOver * (outer * outer / (outer * outer + near) - inner * inner / (inner * inner + near));
      inner = outer;
    }
  }
  float share = closed / float(SIDES);
  return mix(smoothstep(0.0, 0.92, share), min(1.0, share * ROOM_ROOF), u_tellsRoof);
}
`;

export { OVERHEAD };
