/* @layer core-game-hooks @kind native */
// "In front of" queries of the developer teleport: where Link must stand, and which way
// he must face, so that a press of A talks to a live sprite or opens a chest.
//
// A sprite answers A when Link's box overlaps its hitbox, both are on the same floor and
// Link faces it (Sprite_ShowSolicitedMessage). The spot is found with the game's own
// hitbox test: Link is moved along each side of the sprite, from far to near, and the
// first position that touches and passes the position check wins. Nothing is left moved.
//
// A chest answers A from the tile row under it, facing up. Its place comes from the
// loaded room's chest table (dung_chest_locations), which the room loader fills. The
// loader clears the table's big-chest flag once the chest is drawn, so the size is read
// from the collision attributes: a big chest carries its own attribute four tiles wide.
// A chest the room's tag still hides has no attribute yet.
//
// Both queries return the facing in bits 0-1 (0 up, 1 down, 2 left, 3 right) and the
// floor in bit 2 (1 = lower), with the spot in the suggested fields of the result buffer
// as pixels from the area's top-left corner. A negative value is a kDevTp code.
#include "game_hooks_internal.h"
#include "dev_teleport.h"
#include "src/sprite.h"

enum { kSpriteSlots = 16,
       kChestSlots = 6,
       kReach = 40,
       kChestAttr = 0x58,
       kChestOpenBit = 0x100 };

// Offsets from the spot under a chest at which the game's A test still finds it
// (Link_HandleLiftables probes 7 pixels right of Link's corner and 6 below it).
enum { kChestSpots = 6 };
static const int8 kChestDx[kChestSpots] = {0, 8, -7, 0, 8, -7};
static const int8 kChestDy[kChestSpots] = {0, 0, 0, 1, 1, 1};

// Sides tried in order: under the sprite, left of it, right of it, above it.
static const int8 kSideDx[4] = {0, -1, 1, 0};
static const int8 kSideDy[4] = {1, 0, 0, -1};

// Link's facing for each answer of Sprite_DirectionToFaceLink, as sprite.c pairs them.
static const uint8 kFacingOfDir[4] = {2, 3, 0, 1};

static bool Touches(int k) {
  if (!sprite_flags4[k]) {
    cur_sprite_x = Sprite_GetX(k);
    cur_sprite_y = Sprite_GetY(k);
    return Sprite_SetupHitBox00(k);
  }
  SpriteHitBox hb;
  Link_SetupHitBox(&hb);
  Sprite_SetupHitBox(k, &hb);
  return CheckIfHitBoxesOverlap(&hb);
}

// Slot of the |nth| live sprite (from 0) of sprite type |type|, or -1.
EMSCRIPTEN_KEEPALIVE
int WasmDevFindSprite(int type, int nth) {
  if (!DevTeleport_Gate() || nth < 0) return -1;
  for (int k = 0; k < kSpriteSlots; k++)
    if (sprite_state[k] != 0 && sprite_type[k] == type && nth-- == 0) return k;
  return -1;
}

// The spot and facing from which A talks to the live sprite in |slot|. kDevTp_BadArgument
// when the slot is empty, kDevTp_InvalidPosition when no side of the sprite can be stood on.
EMSCRIPTEN_KEEPALIVE
int WasmDevFrontOfSprite(int slot) {
  if (!DevTeleport_Gate()) return kDevTp_GateClosed;
  int state = DevTeleport_Begin();
  if (state != kDevTp_Ok) return DevTeleport_Report(state);
  if (slot < 0 || slot >= kSpriteSlots || sprite_state[slot] == 0)
    return DevTeleport_Report(kDevTp_BadArgument);
  DevArea a = DevTeleport_Area();
  int layer = player_is_indoors ? (sprite_floor[slot] & 1) : 0;
  uint16 keep_x = link_x_coord, keep_y = link_y_coord;
  uint8 keep_layer = link_is_on_lower_level;
  int sx = Sprite_GetX(slot), sy = Sprite_GetY(slot) - 8;
  int found = -1, fx = -1, fy = -1;
  link_is_on_lower_level = (uint8)layer;
  for (int side = 0; side < 4 && found < 0; side++) {
    for (int d = kReach; d >= 0 && found < 0; d--) {
      int wx = sx + kSideDx[side] * d, wy = sy + kSideDy[side] * d;
      int tx, ty;
      link_x_coord = (uint16)wx;
      link_y_coord = (uint16)wy;
      if (!Touches(slot)) continue;
      if (DevTeleport_Validate(wx - a.ox, wy - a.oy, layer, &tx, &ty) != kDevTpReason_None) continue;
      found = kFacingOfDir[Sprite_DirectionToFaceLink(slot, NULL) & 3];
      fx = wx - a.ox;
      fy = wy - a.oy;
    }
  }
  link_x_coord = keep_x;
  link_y_coord = keep_y;
  link_is_on_lower_level = keep_layer;
  if (found < 0) {
    DevTeleport_NoteRefusal(kDevTpReason_Wall, -1, -1);
    return DevTeleport_Report(kDevTp_InvalidPosition);
  }
  DevTeleport_NoteRefusal(kDevTpReason_None, fx, fy);
  DevTeleport_Report(kDevTp_Ok);
  return found | (layer << 2);
}

static int RefuseChest(int reason, int sx, int sy) {
  DevTeleport_NoteRefusal(reason, sx, sy);
  return DevTeleport_Report(kDevTp_InvalidPosition);
}

// The spot under chest |chest| (its order in the loaded room, from 0), facing up.
// kDevTp_BadArgument outdoors or when the room has no such chest. kDevTp_InvalidPosition
// with a reason otherwise: the chest is already open, the room's tag still hides it, or
// no spot in reach under it can be stood on (the nearest valid position is then given).
EMSCRIPTEN_KEEPALIVE
int WasmDevFrontOfChest(int chest) {
  if (!DevTeleport_Gate()) return kDevTp_GateClosed;
  int state = DevTeleport_Begin();
  if (state != kDevTp_Ok) return DevTeleport_Report(state);
  if (!player_is_indoors || chest < 0 || chest >= kChestSlots || chest >= (dung_num_chests_x2 >> 1))
    return DevTeleport_Report(kDevTp_BadArgument);
  uint16 loc = dung_chest_locations[chest];
  if (!loc || (dung_savegame_state_bits & (kChestOpenBit << chest)))
    return RefuseChest(kDevTpReason_ChestOpened, -1, -1);
  int cell = (loc & 0x7fff) >> 1;
  uint8 attr = (uint8)(kChestAttr + chest);
  if (dung_bg2_attr_table[cell] != attr) return RefuseChest(kDevTpReason_ChestHidden, -1, -1);
  bool big = dung_bg2_attr_table[cell + XY(2, 1)] == attr;
  int pos = cell & 0xfff;
  int layer = (cell & 0x1000) ? 1 : 0;
  int x = (pos & 0x3f) * 8 + (big ? 8 : 0);
  int y = ((pos >> 6) + (big ? 3 : 2)) * 8 - 8;
  int near_x = -1, near_y = -1;
  for (int i = 0; i < kChestSpots; i++) {
    int tx = x + kChestDx[i], ty = y + kChestDy[i], sx, sy;
    if (DevTeleport_Validate(tx, ty, layer, &sx, &sy) == kDevTpReason_None) {
      DevTeleport_NoteRefusal(kDevTpReason_None, tx, ty);
      DevTeleport_Report(kDevTp_Ok);
      return layer << 2;
    }
    if (i == 0) near_x = sx, near_y = sy;
  }
  return RefuseChest(kDevTpReason_ChestBlocked, near_x, near_y);
}
