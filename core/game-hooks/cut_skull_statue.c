/* @layer core-game-hooks @kind native */
// The big skull of Skull Woods (kCutContent_SkullStatue).
//
// The cartridge holds a room object that no room uses: a skull four tiles wide and four high, built
// from the Skull Woods wall tiles (the sixteen tilemap words at 0xF1E of the predefined tile data,
// stored a column at a time). Its tiles are in the dungeon's own tileset, so every Skull Woods room
// can show it.
//
// With the option on the skull stands as a statue in two rooms of the dungeon, two to a room, against
// the top wall where the floor is otherwise empty. The words go into the room's tilemap after its
// own objects are drawn. The game then derives the collision from the tilemap as it does for every
// tile, and these tiles are solid in the dungeon's tile table, so the statues block the way like a
// wall. No sprite, chest, pot or door is under them and the paths beside them stay two tiles wide.
//
// With the option off or Vanilla Safe on the room is drawn as the cartridge draws it. Rooms baked
// from the second cartridge never reach the call site.
#include "game_hooks_internal.h"
#include "cut_content.h"

enum {
  kSkullWords = 0xf1e,  // offset of the object's words in the predefined tile data
  kSize = 4,
  kRoomTiles = 64,
  kStatues = 4,
};

// Room and the top left tile of each statue, in 8 px tiles of the room's 64x64 map.
typedef struct {
  uint16 room;
  uint8 x, y;
} SkullStatue;

static const SkullStatue kStatue[kStatues] = {
  {0x67, 10, 7},
  {0x67, 18, 7},
  {0x56, 5, 7},
  {0x56, 23, 7},
};

static void Draw(const SkullStatue *statue) {
  const uint16 *src = SrcPtr(kSkullWords);
  for (int col = 0; col < kSize; col++)
    for (int row = 0; row < kSize; row++)
      dung_bg2[(statue->y + row) * kRoomTiles + statue->x + col] = *src++;
}

// After the room's own objects are drawn (dungeon.c, Dungeon_LoadRoom).
void GameHook_SkullStatues(void) {
  if ((enhanced_features4 & kCutContent_SkullStatue) == 0) return;
  for (int i = 0; i < kStatues; i++)
    if (kStatue[i].room == dungeon_room_index) Draw(&kStatue[i]);
}
