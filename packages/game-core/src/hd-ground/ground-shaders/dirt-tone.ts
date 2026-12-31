/* @layer bridge-wasm @kind data */
const DIRT_TONE = `
int stoneTone(ivec2 world) {
  const ivec2 ROOM = ivec2(13, 10);
  ivec2 cell = cellOf(world, ROOM);
  if (chance(cell, 60) > 0.42) return -1;
  ivec2 corner = cell * ROOM + ivec2(2 + pick(cell, 61, 7), 2 + pick(cell, 62, 5)), at = world - corner;
  if (fieldAt(corner).r < 0.9 || kindAt(toArea(corner)) != DIRT) return -1;
  int wide = 2 + pick(cell, 63, 3), inset = wide > 3 ? 1 : 0, foot = wide > 2 ? 2 : 1;
  if (at.y == 0 && at.x >= inset && at.x < wide - inset) return DL;
  if (wide > 2 && at.y == 1 && at.x >= 0 && at.x < wide) return at.x < 2 ? DL : D1;
  return at.y == foot && at.x >= 0 && at.x <= wide ? D2 : -1;
}

int crackTone(ivec2 world) {
  if (u_isRoom > 0.5) return -1;
  const ivec2 ROOM = ivec2(37, 25);
  ivec2 cell = cellOf(world, ROOM), start = cell * ROOM + ivec2(3 + pick(cell, 84, 16), 6 + pick(cell, 85, 12));
  int across = world.x - start.x, wide = 8 + pick(cell, 86, 7);
  if (chance(cell, 87) >= 0.45 || across < 0 || across >= wide || fieldAt(start + ivec2(wide / 2, 0)).r <= 0.97) return -1;
  int row = start.y, bend = across / 3;
  for (int part = 0; part < 5; part += 1) if (part < bend) row += pick(cell, 88 + part, 3) - 1;
  int below = world.y - row;
  if (below == 0) return D3;
  if (across == wide / 2 + 1 && (below == 1 || below == 2)) return D2;
  return below == 1 && across > 1 && across < wide - 1 ? DL : -1;
}

int furrowTone(ivec2 world) {
  int row = cellOf(world, ivec2(4)).y;
  for (int down = -1; down <= 1; down += 1) {
    int line = row + down, shift = pick(ivec2(7, line), 70, 12), column = int(floor(float(world.x - shift) / 12.0));
    for (int side = 0; side >= -1; side -= 1) {
      ivec2 cell = ivec2(column + side, line);
      float many = drift(cell * ivec2(12, 4), 24.0, 71);
      if (chance(cell, 72) > many * 1.1 - 0.12) continue;
      int across = world.x - (cell.x * 12 + shift + pick(cell, 73, 6)), wide = 3 + pick(cell, 75, 6);
      if (across < 0 || across >= wide) continue;
      int own = line * 4 + pick(cell, 74, 4) - (across * 2 >= wide ? pick(cell, 76, 2) : 0) + (across == wide - 1 ? pick(cell, 77, 2) : 0);
      if (world.y == own) return many > 0.6 ? D2 : D1;
      if (world.y == own + 1 && many > 0.6 && across > 0 && across < wide - 1) return DL;
    }
  }
  return -1;
}

int sproutTone(ivec2 world) {
  const ivec2 ROOM = ivec2(11, 9);
  ivec2 cell = cellOf(world, ROOM), root = cell * ROOM + ivec2(2 + pick(cell, 114, 7), 3 + pick(cell, 115, 6));
  float soil = fieldAt(root).r;
  if (soil <= 0.7 || soil >= 0.995 || chance(cell, 116) >= 0.45) return -1;
  if (leaf(world, root, 3, 1, -1.4).x >= 0.0) return G3;
  return leaf(world, root + ivec2(1, 0), 2 + pick(cell, 117, 2), 1, 1.0).x >= 0.0 ? G2 : -1;
}

int dirtTone(ivec2 world) {
  int tone = stoneTone(world);
  if (tone < 0) tone = crackTone(world);
  if (tone < 0) tone = furrowTone(world);
  if (tone < 0) tone = sproutTone(world);
  if (tone >= 0) return tone;
  if (chance(world, 78) > 0.985) return D1;
  ivec2 torn = world + ivec2(pick(ivec2(world.y, world.x / 9), 80, 5), pick(ivec2(world.x / 3, world.y / 5), 81, 2));
  if (fieldAt(torn).r < 0.86) return D1;
  float worn = min(fieldAt(world).b, 0.8) * 0.45 + drift(torn, 27.0, 82) * 0.4 + drift(torn, 9.0, 83) * 0.15;
  return worn > 0.64 ? DL : D0;
}
`;

export { DIRT_TONE };
