/* @layer core-game-hooks @kind native */
// The packed form of a pose, which crosses to the host and to other games: kPose_Bytes, little endian,
// fields in the order of PlayerPose (other_players.h), the ninth bit of an entry's dy beside its size. A block from outside is checked field by field here,
// so the drawing can use it without a second look.
#include "game_hooks_internal.h"
#include "other_players.h"

enum {
  kTileStep = 0x20,       // every source is a multiple of one 4bpp tile
  kSheetEnd = 0x7000,
  kWideReach = 0x240,     // two tiles, and the two of the row below, 0x200 further
  kSwordLast = 0x1e0,     // the furthest of the game's eight sword places
  kShieldEnd = 0xc0,
  kItemFirst = 0x9480,    // the item tiles the game keeps unpacked in WRAM
  kItemEnd = 0xa480,
  kPairBytes = 0x40,
};

void Pose_Pack(const PlayerPose *pose, uint8 *out) {
  BufW b = BufW_Init(out);
  BufW_U8(&b, pose->version);
  BufW_U8(&b, pose->flags);
  BufW_U8(&b, pose->module);
  BufW_U8(&b, pose->submodule);
  const uint16 words[6] = {pose->room, pose->area, pose->entrance, pose->x, pose->y, pose->z};
  for (int i = 0; i < 6; i++) BufW_U16(&b, words[i]);
  const uint8 bytes[8] = {pose->floor, pose->facing, pose->sword, pose->shield, pose->outfit, pose->gloves, pose->count, pose->palace};
  for (int i = 0; i < 8; i++) BufW_U8(&b, bytes[i]);
  for (int i = 0; i < kPose_Tiles; i++) BufW_U16(&b, pose->tiles[i]);
  for (int i = 0; i < kPose_Entries; i++) {
    const PoseEntry *e = &pose->entries[i];
    BufW_U8(&b, (uint8)e->dx);
    BufW_U8(&b, (uint8)e->dy);
    BufW_U8(&b, e->tile);
    BufW_U8(&b, e->attr);
    BufW_U8(&b, (uint8)(e->large | (((uint16)e->dy >> 8) & 1) << 1));
  }
}

static uint16 Word(const uint8 *in, int at) { return (uint16)(in[at] | in[at + 1] << 8); }

static bool InSteps(int value, int first, int end) {
  return value >= first && value <= end && value % kTileStep == 0;
}

static bool TilesValid(const PlayerPose *pose) {
  for (int i = 0; i < 2; i++)
    if (!InSteps(pose->tiles[i], 0, kSheetEnd - kWideReach)) return false;
  for (int i = 2; i < 4; i++)
    if (!InSteps(pose->tiles[i], 0, kSheetEnd - kTileStep)) return false;
  if (!InSteps(pose->tiles[4], 0, kSwordLast) || !InSteps(pose->tiles[5], 0, kShieldEnd - kPairBytes)) return false;
  for (int i = 6; i < 8; i++)
    if (!InSteps(pose->tiles[i], kItemFirst, kItemEnd - kPairBytes)) return false;
  return true;
}

bool Pose_Unpack(const uint8 *in, PlayerPose *pose) {
  PlayerPose read = {.version = in[0], .flags = in[1], .module = in[2], .submodule = in[3], .room = Word(in, 4), .area = Word(in, 6), .entrance = Word(in, 8), .x = Word(in, 10), .y = Word(in, 12), .z = Word(in, 14), .floor = in[16], .facing = in[17], .sword = in[18], .shield = in[19], .outfit = in[20], .gloves = in[21], .count = in[22], .palace = in[23]};
  if (read.version != kPose_Version || read.floor > 3 || read.sword > 4 || read.shield > 3) return false;
  if (read.outfit > 4 || read.gloves > 2 || read.count > kPose_Entries) return false;
  for (int i = 0; i < kPose_Tiles; i++) read.tiles[i] = Word(in, 24 + i * 2);
  if (read.count != 0 && !TilesValid(&read)) return false;
  for (int i = 0; i < read.count; i++) {
    const uint8 *e = in + 40 + i * 5;
    if (e[4] > 3) return false;
    read.entries[i] = (PoseEntry){.dx = (int8)e[0], .dy = (int16)(e[1] - (e[4] & 2 ? 256 : 0)), .tile = e[2], .attr = e[3] & 0xfe, .large = e[4] & 1};
  }
  *pose = read;
  return true;
}
