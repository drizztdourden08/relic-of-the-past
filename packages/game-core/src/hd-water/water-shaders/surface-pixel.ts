/* @layer bridge-wasm @kind logic */
const SURFACE_PIXEL = `
float shoreOf(vec4 field) { return (field.r - 0.5) * 48.0; }

vec3 colorOf(uint entry) { return texelFetch(u_palette, ivec2(int(entry), 0), 0).rgb * u_bright; }

uint waterAt(ivec2 cell, uint layer, vec3 plain) {
  uvec2 entry = texelFetch(u_entries, cell, 0).rg;
  if (layer < 1u || layer > (u_room > 0.5 ? 3u : 2u)) return 0u;
  if (u_veil < 0.5 || layer == 3u) return entry.r;
  bool isMixed = distance(plain, colorOf(entry.r)) > 0.03;
  return isMixed ? entry.g : 0u;
}

uint kindOf(uint entry, bool isWet) {
  if (entry == 0u) return 0u;
  uint found = texelFetch(u_kinds, ivec2(int(entry), 0), 0).r;
  bool isSure = found < 8u && u_room < 0.5;
  return isSure || isWet ? found & 7u : 0u;
}

float shareOf(uint layer, uint entry, vec3 plain) {
  if (layer == 3u) return 1.0;
  if (u_veil > 0.0) return u_mixed;
  return distance(plain, colorOf(entry)) > 0.03 ? u_mixed : 1.0;
}

float splashAt(ivec2 cell, uint number) {
  uint entry = texelFetch(u_entries, cell, 0).r;
  bool isMine = number == 0u;
  for (int at = 0; at < 16 && !isMine; at += 1) isMine = u_feet[at].z > 0.0 && uint(u_feet[at].w) == number;
  if (!isMine) return 0.0;
  if (entry == 0xa1u) return 1.5;
  if (entry == 0xa6u) return 0.95;
  if (entry == 0xa7u) return 0.55;
  return entry == 0xa2u ? 0.14 : 0.0;
}
`;

export { SURFACE_PIXEL };
