/* @layer core-game-hooks @kind native */
#include "gba_alttp_internal.h"

#include <string.h>

#include "src/variables.h"
#include "src/assets.h"

/**
 * The sprite palettes of a room of the second cartridge.
 *
 * A room header names one entry of a four byte table: the background colour set, then three
 * sprite palette numbers. The cartridge keeps the engine's 41 entries and adds three for this
 * dungeon (table 0x0822BC6C, read by the header routine at 0x08080E7C). The port gives every
 * room of the dungeon one appended engine entry for its background, so the three sprite
 * numbers of the room's own entry come from the extraction here, one triple per room.
 */
enum { kNumbersPerRoom = 3,
       kRowColors = 16,
       kFirstSpriteRow = 8,
       kMainRows = 4,
       kMainRowColors = 15,
       kDarkWorldSet = kMainRows * kMainRowColors,
       kRepeatedColors = 8 };

static void CopyColors(size_t at, const void *colors, size_t count) {
  memcpy(main_palette_buffer + at, colors, count * sizeof(uint16));
  memcpy(aux_palette_buffer + at, colors, count * sizeof(uint16));
}

/**
 * The sprite rows the cartridge holds in this dungeon and the engine does not load indoors.
 *
 * Measured in the cartridge's colour memory in room 0x78. Sprite rows 1 to 4 are the dark
 * world's main set (0x083BD7D8, colour for colour the engine's own dark world set), where the
 * engine picks the light world's set for every interior. The upper half of sprite row 0
 * repeats the first eight colours of the room's background set (0x083BE558 for set 8), where
 * the engine repeats its own set.
 */
void GbaAlttp_ApplyRoomSpriteRows(const uint8 *background) {
  const uint16 *set = kPalette_MainSpr + kDarkWorldSet;
  for (int row = 0; row < kMainRows; row++)
    CopyColors((kFirstSpriteRow + 1 + row) * kRowColors + 1, set + row * kMainRowColors, kMainRowColors);
  CopyColors(kFirstSpriteRow * kRowColors + kRowColors / 2, background, kRepeatedColors);
}

void GbaAlttp_SelectRoomSpritePalettes(void) {
  if (!GbaAlttp_IsBankRoom(dungeon_room_index))
    return;
  int index = GbaAlttpFindRoom(dungeon_room_index);
  MemBlk numbers = GbaAlttpAsset(kGbaAssetRoomSpritePalettes);
  if (index < 0 || (size_t)(index + 1) * kNumbersPerRoom > numbers.size)
    return;
  const uint8 *room = numbers.ptr + index * kNumbersPerRoom;
  palette_sp0l = room[0];
  palette_sp5l = room[1];
  palette_sp6l = room[2];
}
