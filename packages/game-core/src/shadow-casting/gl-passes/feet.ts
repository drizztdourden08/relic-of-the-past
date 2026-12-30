/* @layer bridge-wasm @kind data */
const FEET = `
const float FEET_MARKS = 96.0 / 255.0;
float glowOf(float mark) { return max(0.0, (mark - FEET_MARKS - 0.002) / (1.0 - FEET_MARKS)); }
float feetOf(float mark, float bodies) { return max(bodies, mark <= FEET_MARKS + 0.001 ? mark / FEET_MARKS : 0.0); }
`;

export { FEET };
