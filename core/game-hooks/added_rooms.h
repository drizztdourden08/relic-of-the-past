/* @layer core-game-hooks @kind native */
// Who owns which room and entrance number past the game's own. Take a free one here before you use it.
//
//   rooms       0x000-0x127  the game
//               0x128        the bee and fairy shop of the second cartridge
//               0x129-0x13f  new rooms of mods, given out per profile
//               0x140-       no number for a room that remembers something: the save has no word for it
//   entrances   0x00-0x85    the game
//               0x86-0x87    new rooms of mods
//               0x88         the bee and fairy shop
//               0x89-0x9d    new rooms of mods
//               0x9e-        free
//
// The rooms of the added palace count in a bank of their own (gba_alttp.h) and touch none of these. The host has
// the same split in packages/mods/src/rooms/room-split.constants.ts: change both together.
#ifndef GAME_HOOKS_ADDED_ROOMS_H
#define GAME_HOOKS_ADDED_ROOMS_H

enum {
  kRoom_BeeShop = 0x128,
  kFirstModRoom = 0x129,
  kEndOfModRooms = 0x140,
  kFirstAddedEntrance = 0x86,
  kEntrance_BeeShop = 0x88,
  kEndOfModEntrances = 0x9e,
};

#endif  // GAME_HOOKS_ADDED_ROOMS_H
