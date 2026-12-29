/* @layer core-game-hooks @kind native */
// The horned helmet of the soldiers (kCutContent_SoldierHelmets).
//
// Sprite sheet 19 holds, in its first three 16x16 pictures, a horned helmet seen from the front, the
// side and the back, which the cartridge never shows. With the option on, about half the soldiers of
// the kinds in WearerKind wear it.
//
// Only a soldier with the light world's head changes. The head's tiles are the second sprite sheet
// of the screen, and that sheet is 73 wherever the head is the light world's; the Dark World and
// Ganon's Tower load the pig's head there. The test is on the loaded sheet, so it holds for any room.
//
// The helmet takes no tile. Few screens load sheet 19, and the sprite pages of the others are full,
// so the art stays here, decoded once, and the picture unit is given it in place of the head's tiles
// for the one OAM slot that holds the head (GameHook_SoldierHelmetTile). OAM, video memory, colours
// and every game value stay what they are with the option off.
//
// Who wears it comes from where he was loaded: the room and his place in its sprite list indoors, the
// area and the map block he was placed on outdoors, and his slot when he has neither. The game's
// random number generator is never asked, so its sequence does not move. The answer is held while he
// is being drawn, because the room or area number changes under him during a transition.
//
// A slot stays marked until its OAM entry changes, so a frame that shows the last sprites again
// without drawing them keeps the helmet.
#include "game_hooks_internal.h"
#include "cut_content.h"
#include "sprite_replace_table.h"
#include "src/load_gfx.h"

enum {
  kHelmetSheet = 19,
  kLightHeadSheet = 73,
  kPictures = 3,
  kHeadCharFront = 0x40,
  kPageBit = 1,
  kSheetCols = 16,
  kSheetBytes = 0x4000,
  kTile3bpp = 24,
  kTileWords = 16,
  kPlaneWords = 8,
  kOamSlots = 128,
  kSpriteSlots = 16,
  kNoListIndex = 0xff,
  kNoMapBlock = 0xffff,
  kRoomFactor = 31,
  kAreaFactor = 131,
  kMixFactor = 0x9E3779B1u,
  kMixShift = 16,
};

typedef struct {
  uint8 type;
  uint16 place;
  bool held, drawn, wears;
} Wearer;

typedef struct {
  bool on, fresh;
  uint8 picture;
  OamEnt entry;
} HelmetSlot;

static Wearer g_wearers[kSpriteSlots];
static HelmetSlot g_slots[kOamSlots];
static bool g_any;
static uint16 g_art[kPictures][4][kTileWords];  // picture, quarter (row half * 2 + column half), tile
static const uint8 *g_packed;

static bool WearerKind(uint8 type) {
  switch (type) {
    case 0x41:  // blue, sword
    case 0x42:  // green, sword
    case 0x43:  // red, spear
    case 0x45:  // red, spear, runs at the player
    case 0x46:  // blue, bow
    case 0x47:  // green, bow, out of a bush
    case 0x4b:  // green, short sword
      return true;
    default:
      return false;
  }
}

// One 3bpp tile as the picture unit reads it: planes 0 and 1 word by word, then plane 2.
static void Tile(uint16 *dst, const uint8 *src) {
  for (int i = 0; i < kPlaneWords; i++) {
    dst[i] = (uint16)(src[i * 2] | src[i * 2 + 1] << 8);
    dst[kPlaneWords + i] = src[kPlaneWords * 2 + i];
  }
}

// Decoded again only when the assets hand over another sheet.
static bool LoadArt(void) {
  const uint8 *packed = kSprGfx(kHelmetSheet).ptr;
  if (packed == NULL) return false;
  if (packed == g_packed) return true;
  static uint8 sheet[kSheetBytes];
  if (Decomp_spr(sheet, kHelmetSheet) < 2 * kSheetCols * kTile3bpp) return false;
  for (int p = 0; p < kPictures; p++)
    for (int q = 0; q < 4; q++)
      Tile(g_art[p][q], sheet + ((q >> 1) * kSheetCols + p * 2 + (q & 1)) * kTile3bpp);
  g_packed = packed;
  return true;
}

// The place in the room's list, or the map block outdoors, that soldier |k| was loaded from.
static uint16 PlaceOf(int k) {
  if (player_is_indoors) return sprite_N[k] != kNoListIndex ? sprite_N[k] : (uint16)k;
  return sprite_N_word[k] != kNoMapBlock ? sprite_N_word[k] : (uint16)k;
}

static uint32 LoadedFrom(uint16 place) {
  if (player_is_indoors) return (uint32)dungeon_room_index * kRoomFactor + place;
  return (uint32)overworld_screen_index * kAreaFactor + place;
}

static bool Wears(int k) {
  Wearer *w = &g_wearers[k];
  uint16 place = PlaceOf(k);
  if (!w->held || w->type != sprite_type[k] || w->place != place) {
    uint32 mixed = (LoadedFrom(place) + 1) * kMixFactor;
    *w = (Wearer){sprite_type[k], place, true, true, ((mixed >> kMixShift) & 1) != 0};
  }
  w->drawn = true;
  return w->wears;
}

static bool Live(void) {
  return (enhanced_features4 & kCutContent_SoldierHelmets) != 0;
}

void GameHook_SoldierHelmet(int k, const OamEnt *head) {
  if (!Live()) return;
  int slot = (int)(head - oam_buf);
  if (slot < 0 || slot >= kOamSlots) return;
  int picture = (head->charnum - kHeadCharFront) >> 1;
  g_slots[slot].on = false;
  if (picture < 0 || picture >= kPictures || (head->flags & kPageBit) == 0) return;
  if (!WearerKind(sprite_type[k]) || sprite_gfx_subset_1 != kLightHeadSheet) return;
  if (!Wears(k) || !LoadArt()) return;
  g_slots[slot] = (HelmetSlot){true, true, (uint8)picture, *head};
  g_any = true;
}

// A head tile that comes from a sprite pack stays the pack's.
const uint16 *GameHook_SoldierHelmetTile(int slot, int row, int col, const uint16 *vendored) {
  if (!g_any || !g_slots[slot].on || ReplaceTable_HoldsTile(vendored)) return vendored;
  int quarter = (row >> 3) * 2 + (col >> 3);
  return &g_art[g_slots[slot].picture][quarter][row & 7];
}

// Whether slot |i| still holds the head it was marked for. An entry drawn this frame may have been
// moved since (the dying sprite's clean up does); one carried over from an earlier frame may not.
static bool StillHead(const HelmetSlot *s, int i) {
  const OamEnt *now = &oam_buf[i];
  if (now->charnum != s->entry.charnum || now->flags != s->entry.flags) return false;
  return s->fresh || (now->x == s->entry.x && now->y == s->entry.y);
}

// Frame end (GameHook_ModuleFrameEnd): drops the marks whose entry another sprite took or nobody
// drew, and the held choice of a soldier who was not drawn.
void CutSoldierHelmet_FrameEnd(void) {
  if (g_any) {
    g_any = false;
    for (int i = 0; i < kOamSlots; i++) {
      HelmetSlot *s = &g_slots[i];
      if (!s->on) continue;
      s->on = Live() && StillHead(s, i);
      s->fresh = false;
      s->entry = oam_buf[i];
      g_any |= s->on;
    }
  }
  for (int k = 0; k < kSpriteSlots; k++) {
    g_wearers[k].held &= g_wearers[k].drawn;
    g_wearers[k].drawn = false;
  }
}
