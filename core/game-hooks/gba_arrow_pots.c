/* @layer core-game-hooks @kind native */
/**
 * An arrow breaks the pot it flies over.
 *
 * The cartridge's arrow routine (ROM 0x0811975c) hands the tile under the arrow's tip to the
 * routine that serves the hammer (ROM 0x08081928), with a flag that makes a pot break whatever
 * Link holds. The pot's secret is revealed and its floor drawn the way a lifted pot leaves it.
 * A wooden arrow ends on the pot; a silver one flies on. The tip offsets are the engine's own
 * (ROM 0x08171af8 down, 0x08171b0c across).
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
};

static const int8 kTipX[4] = { 8, 8, 0, 16 };
static const int8 kTipY[4] = { 0, 16, 5, 5 };

static uint16 ArrowTipCell(int k) {
  int dir = ancilla_dir[k] & 3;
  uint16 x = Ancilla_GetX(k) + kTipX[dir];
  uint16 y = Ancilla_GetY(k) + kTipY[dir];
  return (y & 0x1f8) << 3 | (x & 0x1f8) >> 3 | (link_is_on_lower_level ? 0x1000 : 0);
}

static void BreakPot(uint16 cell, int pot) {
  Point16U at;
  dung_misc_objs_index = pot * 2;
  RevealPotItem(cell, dung_object_tilemap_pos[pot]);
  RoomDraw_16x16Single(dung_misc_objs_index);
  ManipBlock_Something(&at);
  BYTE(dung_secrets_unk1) |= kSecretIsBroken;
  Sprite_SpawnImmediatelySmashedTerrain(kSmashedPot, at.x, at.y);
  AncillaAdd_BushPoof(at.x, at.y);
}

/** Run once a frame for a flying arrow. True when the arrow ended on a pot. */
bool GbaAlttp_ArrowBreaksPot(int k) {
  if (!GbaAlttp_IsBakedRoomActive())
    return false;
  uint16 cell = ArrowTipCell(k);
  uint8 attr = dung_bg2_attr_table[cell];
  if ((attr & kPotAttrMask) != kPotAttr)
    return false;
  int pot = attr & 0xf;
  if ((dung_replacement_tile_state[pot] & kPotStateMask) != kPotState)
    return false;
  BreakPot(cell, pot);
  if (link_item_bow >= kSilverBow)
    return false;
  ancilla_type[k] = 0;
  return true;
}
