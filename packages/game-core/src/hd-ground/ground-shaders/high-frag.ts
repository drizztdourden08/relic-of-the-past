/* @layer bridge-wasm @kind logic */
import { GROWTH_HEAD } from './growth-head';
import { LIVING_GROWTH, STILL_GROWTH } from './sway';

const highFrag = (isLiving: boolean): string => `${GROWTH_HEAD}${isLiving ? LIVING_GROWTH : STILL_GROWTH}
int lighter(int tone) { return tone == T3 ? T2 : tone == T2 ? T1 : tone == T1 ? T0 : TH; }
int darker(int tone) { return tone == TH ? T0 : tone == T0 ? T1 : tone == T1 ? T2 : tone; }

int lowered(int high, vec4 sway) {
  float whole = float(high);
  return max(3, int(sqrt(max(4.0, whole * whole - sway.w * sway.w * 0.85)) - sway.y * 0.6 + 0.5));
}

bool isRooted(ivec2 cell, ivec2 root) {
  if (landAt(root) == TALL) return true;
  return landAt(root - ivec2(0, 1 + pick(cell, 29, 3))) == TALL && !stands(kindAt(toArea(root)));
}

int bladeTone(vec3 blade, bool isEdge) {
  int column = int(blade.y), wide = int(blade.z);
  if (blade.x < 0.16) return T3;
  if (column == 0 && wide > 1) return blade.x > 0.5 ? TH : T0;
  if (column == wide - 1 && wide > 1) return T2;
  return blade.x > 0.8 && !isEdge ? T0 : T1;
}

int tallTone(ivec2 world, ivec2 cell, ivec2 root) {
  const ivec2 CLUMP = ivec2(17, 13);
  int shift = (cellOf(root, CLUMP).y & 1) * 8;
  ivec2 clump = cellOf(root - ivec2(shift, 0), CLUMP);
  vec2 middle = vec2(clump * CLUMP) + vec2(float(shift) + 5.0 + chance(clump, 22) * 7.0, 4.0 + chance(clump, 23) * 5.0);
  vec2 away = vec2(root) - middle;
  float share = fieldAt(root).g;
  bool isEdge = share < 0.8;
  if (isEdge && chance(cell, 30) < 0.36) return -1;
  int high = isEdge ? 4 + pick(cell, 25, 6) : 8 + pick(cell, 24, 4);
  float outwards = (fieldAt(root - ivec2(3, 0)).g - fieldAt(root + ivec2(3, 0)).g) * 5.0;
  float lean = clamp(away.x * 0.42, -3.4, 3.4) + (drift(root, 40.0, 26) - 0.5) * 3.0 + outwards;
  vec4 sway = swayAt(root, cell, 1.0);
  if (sway.y > 4.2 + 5.0 * chance(cell, 133)) return -1;
  vec3 blade = bladeAt(world, root, lowered(high, sway), lean + sway.x, sway.x);
  if (blade.x < 0.0) return -1;
  int tone = bladeTone(blade, isEdge);
  if (away.y > 3.0 || chance(clump, 27) < 0.28) tone = darker(tone);
  if (sway.y > 1.5 || chance(cell, 134) < sway.z * 0.75 - 0.12) tone = lighter(tone);
  return isEdge && tone == TH ? T0 : tone;
}

void main() {
  const ivec2 ROOM = ivec2(4, 4);
  ivec2 at = areaPlace(), world = at + ivec2(u_home), here = cellOf(world, ROOM);
  vec4 field = fieldAt(world);
  int kind = kindAt(at);
  if (field.a > 0.0 || kind == NONE || kind == LEDGE || max(field.g, fieldAt(world + ivec2(0, 7)).g) < 0.02) discard;
  for (int row = 3; row >= 0; row -= 1) {
    for (int col = SPREAD; col >= -SPREAD; col -= 1) {
      ivec2 cell = here + ivec2(col, row), root = cell * ROOM + ivec2(pick(cell, 20, 3) + (cell.y & 1) * 2, pick(cell, 21, 3));
      if (root.y < world.y || !isRooted(cell, root) || isBehind(world, root) || !mayCover(world, root)) continue;
      int tone = tallTone(world, cell, root);
      if (tone >= 0) { grow(tone, root.y - world.y); return; }
    }
  }
  if (landAt(world) != TALL || stands(kind) || kind == DETAIL || underAt(world) < 0.74 || landAt(world + ivec2(0, 2)) != TALL) discard;
  grow(swayAt(world, here, 1.0).y > 4.5 && chance(world, 136) < 0.55 ? T4 : T3, 0);
}
`;

export { highFrag };
