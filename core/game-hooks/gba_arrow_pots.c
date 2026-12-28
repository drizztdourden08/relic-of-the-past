/* @layer core-game-hooks @kind native */
/**
 * What breaks a pot in this dungeon beside a hammer and a throw.
 *
 * The cartridge's arrow routine (ROM 0x0811975c) hands the tile under the arrow's tip to the
 * routine that serves the hammer (ROM 0x08081928), with a flag that makes a pot break whatever
 * Link holds. The pot's secret is revealed and its floor drawn the way a lifted pot leaves it.
 * A wooden arrow ends on the pot; a silver one flies on. The tip offsets are the engine's own
 * (ROM 0x08171af8 down, 0x08171b0c across).
 *
 * With the level 4 sword, and while Link's own item move is over (0x08081a48), three more moves
 * call that routine: a sword swing (0x0809ef98), the fire rod's shot (0x081175a0) and the red
 * boomerang (0x08121ccc). The last two pass the tile under their middle without cutting the
 * room's column out of the x position (0x08117740, 0x08121e36). A room's column is worth that
 * many rows of the tile table, so in the palace the pot that breaks stands that many rows below
 * the shot: thirteen in the room of column 13. The shift is kept, as the cartridge plays it.
 */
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
  kGoldenSword = 4,
  kMiddle = 8,
  kInRoom = 0x1f8,
};

static const int8 kTipX[4] = { 8, 8, 0, 16 };
static const int8 kTipY[4] = { 0, 16, 5, 5 };

static uint16 CellAt(uint16 column, uint16 y) {
  return (((y & kInRoom) << 3) + column) | (link_is_on_lower_level ? 0x1000 : 0);
}

static uint16 ArrowTipCell(int k) {
  int dir = ancilla_dir[k] & 3;
  uint16 x = Ancilla_GetX(k) + kTipX[dir];
  return CellAt((x & kInRoom) >> 3, Ancilla_GetY(k) + kTipY[dir]);
}

static bool BreakPotAt(uint16 cell) {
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

/** True while a swing breaks pots: this dungeon, the level 4 sword, no other item move. */
bool GbaAlttp_SwordBreaksPots(void) {
  return GbaAlttp_IsBakedRoomActive() && link_sword_type == kGoldenSword && link_position_mode == 0;
}

/** Run once a frame for the fire rod's shot and for the red boomerang. */
void GbaAlttp_ShotBreaksPot(int k) {
  if (GbaAlttp_SwordBreaksPots())
    BreakPotAt(CellAt((uint16)(Ancilla_GetX(k) + kMiddle) >> 3, Ancilla_GetY(k) + kMiddle));
}

/** Run once a frame for a flying arrow. True when the arrow ended on a pot. */
bool GbaAlttp_ArrowBreaksPot(int k) {
  if (!GbaAlttp_IsBakedRoomActive() || !BreakPotAt(ArrowTipCell(k)) || link_item_bow >= kSilverBow)
    return false;
  ancilla_type[k] = 0;
  return true;
}
