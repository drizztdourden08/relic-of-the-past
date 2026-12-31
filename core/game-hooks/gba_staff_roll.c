/* @layer core-game-hooks @kind native */
#include "gba_ending_internal.h"
#include "handheld/handheld.h"

// The engine's count of the quest numbers shown, two halves each. ending.c keeps the name to itself.
#define ending_which_dung (*(uint16 *)(g_ram + 0xcc))

/**
 * The cartridge's own staff roll, after its own ending.
 *
 * The cartridge has another list than the base game: its own staff, then the quest history. The
 * roll itself is the engine's, line by line on the text layer. The list is read out of the player's
 * cartridge when his assets are made, so no name is in this source. The record is words: the line
 * count, the line of each quest number, the place of each line in the record (0 for an empty one),
 * then per line its column, its byte length and its tiles.
 *
 * A flag beside the palace's file flags says the roll follows the palace's ending. It is work RAM,
 * so a save state taken in the roll keeps it, and it is left out of the save file.
 *
 * With kHandheld_LongRecord the same list also rolls after the ending of the base game.
 */

enum {
  kNumberRows = 14,
  kFirstNumberRow = 1,
  kFirstLineOffset = kFirstNumberRow + kNumberRows,
  kNumberColumn = 0x19,
  kNumberBytes = 5,
  kNumberDigits = 3,
  kNumberMax = 999,
};

// The tile of the zero, upper and lower half, and the dungeon each number counts (0x081717A4).
static const uint16 kZeroTile[2] = {0x3ce6, 0x3cf6};
static const uint8 kNumberDungeon[kNumberRows] = {1, 0, 2, 3, 10, 6, 5, 8, 11, 9, 7, 12, 13, 15};

static uint16 RollWord(int index) {
  const uint8 *p = GbaAlttpAsset(kGbaAssetStaffRoll).ptr + index * 2;
  return p[0] | p[1] << 8;
}

/** The palace's ending is over: the staff roll that starts now is the cartridge's. */
void GbaEnding_StartStaffRoll(void) {
  GbaAlttp_SetPalaceFileFlag(kGbaPalaceFlagStaffRoll, GbaAlttpAsset(kGbaAssetStaffRoll).size != 0);
}

/** The list that rolls is the cartridge's: after its own ending, or because the player wants it. */
static bool RollsCartridgeList(void) {
  bool wanted = GbaAlttp_PalaceFileFlag(kGbaPalaceFlagStaffRoll) || Handheld(kHandheld_LongRecord) != 0;
  return wanted && GbaAlttpAsset(kGbaAssetStaffRoll).size != 0;
}

/** The credits module shows the palace's ending or the cartridge's roll, whose text names the US letters. */
bool GbaAlttp_CreditsUseUsFont(void) {
  return main_module_index == kEndingCreditsModule
      && (submodule_index >= kEndingFirstSubmodule || (submodule_index >= kEndingStaffRoll && RollsCartridgeList()));
}

static uint16 *AddText(uint16 *dst, int at) {
  int bytes = RollWord(at + 1);
  *dst++ = swap16(R16 + RollWord(at));
  *dst++ = swap16(bytes);
  for (int i = 0; i < (bytes + 1) >> 1; i++)
    *dst++ = RollWord(at + 2 + i);
  return dst;
}

static uint16 *AddNumber(uint16 *dst) {
  uint16 zero = kZeroTile[ending_which_dung & 1];
  int count = IntMin(deaths_per_palace[kNumberDungeon[ending_which_dung >> 1]], kNumberMax);
  *dst++ = swap16(R16 + kNumberColumn);
  *dst++ = swap16(kNumberBytes);
  for (int i = kNumberDigits - 1; i >= 0; i--, count /= 10)
    dst[i] = zero + count % 10;
  ending_which_dung++;
  return dst + kNumberDigits;
}

/**
 * The line of the roll that comes up next, as uploads written at |dst|. Returns where they end, or
 * NULL when the engine's own list is the one that rolls.
 */
uint16 *GbaAlttp_StaffRollLine(uint16 *dst) {
  if (!RollsCartridgeList())
    return NULL;
  if (R18 >= RollWord(0))
    return dst;
  int at = RollWord(kFirstLineOffset + R18);
  if (at)
    dst = AddText(dst, at);
  int row = ending_which_dung >> 1;
  if ((ending_which_dung & 1) || (row < kNumberRows && R18 == RollWord(kFirstNumberRow + row)))
    dst = AddNumber(dst);
  return dst;
}
