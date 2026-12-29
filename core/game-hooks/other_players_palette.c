/* @layer core-game-hooks @kind native */
// The colors another player wears, as the screen shows them right now.
//
// A player's drawing uses two rows of its own: the body's (7, or 0 in a room with a see-through layer) and
// the row whose upper end holds the colors of sword and shield (5, or 3 in such a room). Both are built per
// frame outside the hardware palette and carried through the game's fades the way a sprite pack's colors are
// (sprite_replace_palette.c). Every other row a player's entries name, for the shadow, grass and water, is
// the scene's and is read as it stands.
#include "game_hooks_internal.h"
#include "other_players.h"
#include "sprite_replace_table.h"

enum {
  kRowColors = 16,
  kRows = 2,  // body, gear
  kGlovesAt = 13,
  kSwordAt = 9,
  kSwordColors = 3,
  kShieldAt = 12,
  kShieldColors = 4,
  kElectroOutfit = 4,
  kElectroGear = 2,  // the shock shows the second sword's and shield's colors, whatever is carried
};

static uint16 s_rows[kOtherPlayers_Max][kRows][kRowColors];
static bool s_ready[kOtherPlayers_Max][kRows];

void OtherPalette_FrameBegin(void) {
  memset(s_ready, 0, sizeof(s_ready));
}

static void BodyColors(int player, const PlayerPose *pose, uint16 *colors) {
  memcpy(colors + 1, OtherSheets_Outfit(player, pose->outfit), (kRowColors - 1) * sizeof(uint16));
  if (pose->gloves != 0) colors[kGlovesAt] = OtherSheets_Gloves(player, pose->gloves);
}

static void GearColors(const PlayerPose *pose, int row, uint16 *colors) {
  bool shock = pose->outfit == kElectroOutfit;
  int sword = shock ? kElectroGear : pose->sword, shield = shock ? kElectroGear : pose->shield;
  ReplacePalette_RestRow(row, colors);
  memcpy(colors + kSwordAt, kPalette_Sword + (sword ? sword - 1 : 0) * kSwordColors, kSwordColors * sizeof(uint16));
  memcpy(colors + kShieldAt, kPalette_Shield + (shield ? shield - 1 : 0) * kShieldColors, kShieldColors * sizeof(uint16));
}

const uint16 *OtherPalette_Row(const Ppu *ppu, int player, const PlayerPose *pose, int row) {
  bool swapped = (pose->flags & kPoseFlag_Swapped) != 0;
  int kind = row == (swapped ? 0 : 7) ? 0 : row == (swapped ? 3 : 5) ? 1
                                                                     : -1;
  if (kind == 1 && (pose->flags & kPoseFlag_BareGear)) kind = -1;
  if (kind < 0) return &ppu->cgram[0x80 + row * kRowColors];
  uint16 *shown = s_rows[player][kind];
  if (s_ready[player][kind]) return shown;
  uint16 colors[kRowColors] = {0};
  if (kind == 0) BodyColors(player, pose, colors);
  else GearColors(pose, row, colors);
  ReplacePalette_Fill(shown, colors, row, true, ppu->cgram);
  s_ready[player][kind] = true;
  return shown;
}
