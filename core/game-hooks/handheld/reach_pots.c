/* @layer core-game-hooks @kind native */
/**
 * Pots that break without a throw or a hammer.
 *
 * The handheld's arrow routine (ROM 0x0811975c) hands the tile under the arrow's tip to the
 * routine that serves the hammer (ROM 0x08081928), with a flag that makes a pot break whatever
 * Link holds. The pot's secret is revealed and its floor drawn the way a lifted pot leaves it.
 * A wooden arrow ends on the pot; a silver one flies on. The tip offsets are the engine's own
 * (ROM 0x08171af8 down, 0x08171b0c across).
 *
 * The shot of the fire rod (0x081175a0) and the red boomerang (0x08121ccc) pass the tile under
 * their middle without cutting the room's column out of the x position (0x08117740, 0x08121e36).
 * A room's column is worth that many rows of the tile table, so in the palace the pot that breaks
 * stands that many rows below the shot: thirteen in the room of column 13. The palace plays it as
 * its cartridge does. Everywhere else the pot the shot meets breaks.
 */
#include "tool_reach.h"

#include "gba_alttp_internal.h"
#include "src/ancilla.h"
#include "src/dungeon.h"
#include "src/sprite.h"
#include "src/variables.h"
#include "src/zelda_rtl.h"

enum {
  kPotAttrMask = 0xf0,
  kPotAttr = 0x70,
  kPotStateMask = 0xf0f0,
  kPotState = 0x1010,
  kSilverBow = 3,
  kSecretIsBroken = 0x80,
  kSmashedPot = 1,
  kMiddle = 8,
  kShotTip = 12,  // from the middle of a shot to the tile it is about to meet
  kInRoom = 0x1f8,
  kHand_Powder = 0x40,
};

static const int8 kTipX[4] = {8, 8, 0, 16};
static const int8 kTipY[4] = {0, 16, 5, 5};

static uint16 CellAt(uint16 column, uint16 y) {
  return (((y & kInRoom) << 3) + column) | (link_is_on_lower_level ? 0x1000 : 0);
}

static bool BreakPotInCell(uint16 cell) {
  uint8 attr = dung_bg2_attr_table[cell];
  int pot = attr & 0xf;
  if ((attr & kPotAttrMask) != kPotAttr || (dung_replacement_tile_state[pot] & kPotStateMask) != kPotState)
    return false;
  Point16U at;
  dung_misc_objs_index = pot * 2;
  RevealPotItem(cell, dung_object_tilemap_pos[pot]);
  RoomDraw_16x16Single(dung_misc_objs_index);
  ManipBlock_Something(&at);
  BYTE(dung_secrets_unk1) |= kSecretIsBroken;
  Sprite_SpawnImmediatelySmashedTerrain(kSmashedPot, at.x, at.y);
  AncillaAdd_BushPoof(at.x, at.y);
  return true;
}

bool ItemReach_BreakPot(ReachTool tool, uint16 x, uint16 y) {
  if (!player_is_indoors || !(ItemReach_Of(tool) & kReach_Pot))
    return false;
  return BreakPotInCell(CellAt((x & kInRoom) >> 3, y));
}

// The Powder falls on the tile before Link and asks for that tile the way a sword does.
bool GameHook_SwordBreaksPots(void) {
  if (link_item_in_hand & kHand_Powder)
    return (ItemReach_Of(kTool_Powder) & kReach_Pot) != 0;
  bool is_swung = GbaAlttp_IsBakedRoomActive() || button_b_frames != 0;
  return is_swung && (ItemReach_Of(kTool_Sword) & kReach_Pot) != 0;
}

// Where a shot is about to land: a pot stops it before its middle gets there.
static int TipOf(uint8 velocity) {
  if (velocity == 0) return 0;
  return sign8(velocity) ? -kShotTip : kShotTip;
}

void GameHook_ShotReaches(ReachTool tool, int k) {
  uint16 x = Ancilla_GetX(k) + kMiddle, y = Ancilla_GetY(k) + kMiddle;
  if (GbaAlttp_IsBakedRoomActive()) {
    if (ItemReach_Of(tool) & kReach_Pot) BreakPotInCell(CellAt(x >> 3, y));
    return;
  }
  if (player_is_indoors)
    ItemReach_BreakPot(tool, x + TipOf(ancilla_x_vel[k]), y + TipOf(ancilla_y_vel[k]));
  else if (!ancilla_objprio[k])
    ItemReach_BreakTile(tool, x, y);
}

void GameHook_ShotBlocked(ReachTool tool) {
  static const int8 kFrontX[4] = {8, 8, -4, 20};
  static const int8 kFrontY[4] = {4, 28, 16, 16};
  int dir = link_direction_facing >> 1;
  uint16 x = link_x_coord + kFrontX[dir], y = link_y_coord + kFrontY[dir];
  if (GbaAlttp_IsBakedRoomActive())
    return;
  if (player_is_indoors)
    ItemReach_BreakPot(tool, x, y);
  else
    ItemReach_BreakTile(tool, x, y);
}

bool GameHook_ArrowReaches(int k) {
  int dir = ancilla_dir[k] & 3;
  if (!ItemReach_BreakPot(kTool_Arrow, Ancilla_GetX(k) + kTipX[dir], Ancilla_GetY(k) + kTipY[dir]))
    return false;
  if (link_item_bow >= kSilverBow) return false;
  ancilla_type[k] = 0;
  return true;
}
