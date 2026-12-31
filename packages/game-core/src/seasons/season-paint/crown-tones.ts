/* @layer bridge-wasm @kind data */
const CROWN_TONES = `
const vec3 LIGHT_LOW[5] = vec3[5](vec3(0.565, 0.390, 0.110), vec3(0.545, 0.270, 0.095), vec3(0.440, 0.165, 0.120), vec3(0.400, 0.235, 0.115), vec3(0.360, 0.370, 0.125));
const vec3 LIGHT_HIGH[5] = vec3[5](vec3(0.745, 0.545, 0.165), vec3(0.735, 0.400, 0.140), vec3(0.610, 0.245, 0.160), vec3(0.560, 0.355, 0.175), vec3(0.500, 0.520, 0.180));
const vec3 DARK_LOW[5] = vec3[5](vec3(0.480, 0.215, 0.070), vec3(0.350, 0.095, 0.150), vec3(0.285, 0.130, 0.270), vec3(0.330, 0.180, 0.095), vec3(0.300, 0.270, 0.130));
const vec3 DARK_HIGH[5] = vec3[5](vec3(0.720, 0.365, 0.120), vec3(0.545, 0.165, 0.225), vec3(0.440, 0.215, 0.395), vec3(0.500, 0.295, 0.150), vec3(0.430, 0.385, 0.190));
const int GOLD = 0;
const int LEFT_GREEN = 4;

int hueOf(float dice) { return dice < 0.34 ? 0 : dice < 0.66 ? 1 : dice < 0.86 ? 2 : 3; }
int neighbourOf(int hue, float dice) { return hue == 0 ? 1 : hue == 1 ? (dice < 0.5 ? 0 : 2) : hue == 2 ? 1 : 0; }
vec3 leafTone(int hue, float lit) {
  return u_isDark > 0.5 ? mix(DARK_LOW[hue], DARK_HIGH[hue], lit) : mix(LIGHT_LOW[hue], LIGHT_HIGH[hue], lit);
}
vec3 darkBlossom(float dice, float lit) {
  if (dice < 0.36) return mix(vec3(0.330, 0.215, 0.455), vec3(0.655, 0.490, 0.800), lit);
  if (dice < 0.70) return mix(vec3(0.420, 0.150, 0.340), vec3(0.790, 0.390, 0.640), lit);
  return mix(vec3(0.235, 0.400, 0.415), vec3(0.600, 0.800, 0.770), lit);
}
vec3 lightBlossom(float dice, float lit) {
  if (dice < 0.4) return mix(vec3(0.62, 0.60, 0.66), vec3(0.90, 0.88, 0.87), lit);
  return mix(vec3(0.66, 0.37, 0.48), vec3(0.88, 0.60, 0.68), lit);
}
`;

export { CROWN_TONES };
