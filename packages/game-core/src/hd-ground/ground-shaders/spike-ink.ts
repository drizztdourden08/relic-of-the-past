/* @layer bridge-wasm @kind data */
const SPIKE_INK = `
const uint SPIKES = 240u;
const uint SLIDING = 245u;
const uint NEVER = 255u;
const uint SPIKE_ROW = 3u;
uint shownAt(ivec2 at) {
  uvec2 both = texelFetch(u_shown, at, 0).rg;
  return both.r > 0u ? both.r : both.g;
}

bool isLifted(uint owner, uint shown) { return owner <= 2u && shown >= 128u; }

bool isDrawn(uint shown, uint wanted) {
  if (wanted < SPIKES) return shown == wanted;
  if (wanted == NEVER) return false;
  uint ink = shown & 15u;
  return shown >> 4 == SPIKE_ROW && ink > 0u && ink < 5u;
}
`;

export { SPIKE_INK };
