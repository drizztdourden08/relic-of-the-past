/* @layer core-game-hooks @kind native */
// Ground the player has changed for a while: a bush that is cut, a pot that is lifted. The game makes it whole when it
// loads the place. What a place looked like then is kept, so that the changes can be told, taken back and laid again.
#include "../game_hooks_internal.h"
#include "../shown_area.h"
#include "src/dungeon.h"
#include "src/overworld.h"
#include "fluid_state.h"

enum { kWords = 0x2000,
       kColumns = 64,
       kCellPixels = 16,
       kTilePixels = 8,
       kAround = 64,
       kScreenWidth = 256,
       kScreenHeight = 224,
       kPosMask = 0x3fff,
       kPot = 0x1010,
       kHeavyPot = 0x2020,
       kKindMask = 0xf0f0,
       kObjects = 16 };

static bool s_known;
static uint16 s_place, s_words[kWords];  // both floors of a room, or the blocks of an area
static uint8 s_kinds[kWords];

static const uint8 kNext[4] = {0, kColumns, 1, kColumns + 1};  // upper left, lower left, upper right, lower right

void Fluid_NoteWholeGround(void) {
  s_known = true;
  s_place = Fluid_PlaceNow();
  memcpy(s_words, dung_bg2, sizeof(s_words));
  memcpy(s_kinds, dung_bg2_attr_table, sizeof(s_kinds));
}

// A place the player reached another way, or stood in when the switch was turned on.
void Fluid_WatchGround(void) {
  if (s_known && s_place == Fluid_PlaceNow()) return;
  if (submodule_index != 0 || (main_module_index != MODULE_DUNGEON && main_module_index != MODULE_OVERWORLD)) return;
  // A room whose map the game has emptied for a scene is not the whole one.
  if (player_is_indoors ? ShownRoom() >= 0 : num_memorized_tiles == 0) Fluid_NoteWholeGround();
}

// Doors the player has opened: they are no changed ground.
static bool IsDoor(uint16 word) {
  static const uint16 kDoors[][2] = {{0xda4, 0xdbd}, {0xdcd, 0xdde}, {0x918, 0x91b}, {0xe21, 0xe24}};
  for (int i = 0; i < countof(kDoors); i++)
    if (word >= kDoors[i][0] && word <= kDoors[i][1]) return true;
  return false;
}

static void NoteBlocks(FluidLeftPlace *p) {
  for (int i = 0; i < num_memorized_tiles >> 1 && p->cut_count < kFluid_Cuts; i++) {
    const uint16 at = memorized_tile_addr[i] >> 1;
    if (s_words[at] == memorized_tile_value[i]) continue;
    if (IsDoor(memorized_tile_value[i])) continue;
    p->cuts[p->cut_count++] = (FluidCut){.at = at, .cut = {memorized_tile_value[i]}, .whole = {s_words[at]}};
  }
}

static void NotePots(FluidLeftPlace *p) {
  for (int i = 0; i < kObjects; i++) {
    const uint16 kind = dung_replacement_tile_state[i] & kKindMask, at = (dung_object_tilemap_pos[i] & kPosMask) >> 1;
    if (kind != kPot && kind != kHeavyPot) continue;
    if (dung_bg2[at] == s_words[at] || p->cut_count == kFluid_Cuts) continue;
    FluidCut *cut = &p->cuts[p->cut_count++];
    *cut = (FluidCut){.at = at};
    for (int q = 0; q < 4; q++) {
      cut->cut[q] = dung_bg2[at + kNext[q]], cut->whole[q] = s_words[at + kNext[q]];
      cut->cut_kind[q] = dung_bg2_attr_table[at + kNext[q]], cut->whole_kind[q] = s_kinds[at + kNext[q]];
    }
  }
}

void Fluid_NoteCuts(FluidLeftPlace *p) {
  p->cut_count = 0;
  if (!s_known || s_place != p->place) return;
  if (p->place & kFluid_RoomPlace) NotePots(p);
  else NoteBlocks(p);
}

static bool Refresh(FluidCut *cut, bool is_room) {
  for (int q = 0; q < (is_room ? 4 : 1); q++) {
    const uint16 at = cut->at + (is_room ? kNext[q] : 0);
    cut->whole[q] = s_words[at], cut->whole_kind[q] = s_kinds[at];
  }
  return cut->whole[0] != cut->cut[0];
}

void Fluid_RefreshCuts(FluidLeftPlace *p) {
  int kept = 0;
  for (int i = 0; i < p->cut_count; i++)
    if (Refresh(&p->cuts[i], p->place & kFluid_RoomPlace)) p->cuts[kept++] = p->cuts[i];
  p->cut_count = kept;
}

void Fluid_CutCorner(const FluidCut *cut, int *x, int *y) {
  if (player_is_indoors) {
    *x = ((dungeon_room_index & 15) << 9) + (cut->at & (kColumns - 1)) * kTilePixels;
    *y = ((dungeon_room_index >> 4) << 9 & 0xffff) + ((cut->at >> 6) & (kColumns - 1)) * kTilePixels;
    return;
  }
  const FluidRect a = Fluid_AreaRect(Fluid_AreaNow());
  *x = a.x + (cut->at & (kColumns - 1)) * kCellPixels, *y = a.y + (cut->at >> 6) * kCellPixels;
}

// Near the picture the game keeps the ground in the picture memory; further away it reads the map when it gets there.
bool Fluid_CutIsNear(const FluidCut *cut) {
  int x, y;
  Fluid_CutCorner(cut, &x, &y);
  x -= BG2HOFS_copy2, y -= BG2VOFS_copy2;
  return x > -kAround && x < kScreenWidth + kAround && y > -kAround && y < kScreenHeight + kAround;
}

static void LayPot(const FluidCut *cut, bool is_whole) {
  for (int q = 0; q < 4; q++) {
    const uint16 at = cut->at + kNext[q];
    dung_bg2[at] = is_whole ? cut->whole[q] : cut->cut[q];
    dung_bg2_attr_table[at] = is_whole ? cut->whole_kind[q] : cut->cut_kind[q];
    g_zenv.vram[Dungeon_MapVramAddrNoSwap(at)] = dung_bg2[at];
  }
}

// The game lays the changes of an area again after a map or a menu.
static void KeepChange(uint16 pos, uint16 word) {
  for (int i = 0; i < num_memorized_tiles >> 1; i++) {
    if (memorized_tile_addr[i] != pos) continue;
    memorized_tile_value[i] = word;
    return;
  }
  Overworld_Memorize_Map16_Change(pos, word);
}

static void LayBlock(const FluidCut *cut, bool is_whole) {
  const uint16 pos = cut->at * 2, word = is_whole ? cut->whole[0] : cut->cut[0];
  dung_bg2[cut->at] = word;
  KeepChange(pos, word);
  if (!Fluid_CutIsNear(cut)) return;
  const uint16 *tiles = GetMap16toMap8Table() + word * 4;
  uint16 *to = &g_zenv.vram[Overworld_FindMap16VRAMAddress(pos)];
  to[0] = tiles[0], to[1] = tiles[1], to[0x20] = tiles[2], to[0x21] = tiles[3];
}

void Fluid_LayCut(const FluidCut *cut, bool is_whole) {
  if (player_is_indoors) LayPot(cut, is_whole);
  else LayBlock(cut, is_whole);
}
