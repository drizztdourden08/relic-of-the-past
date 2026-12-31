/* @layer core-game-hooks @kind native */
// Other players in this player's picture. The host hands over a pose per player, already placed where that
// player should stand in this frame; before the frame is drawn the poses become sprites on this screen.
//
// Order. The PPU settles sprite against sprite by their place in OAM, so everybody stands where this
// player's own twelve entries are: those nearer the viewer just before them, the others just after. Nearer
// is a higher floor first and then further south, as the game sorts its own people. Somebody who falls is
// drawn before every sprite, as this player is.
//
// They are drawn only while the game draws this player too, which is what tells a scene from a map, a file
// screen or a loading frame, and never over the mode 7 plane.
#include "game_hooks_internal.h"
#include "other_players.h"
#include "fluid/fluid_bird_draw.h"
#include "fluid/smoke.h"

enum { kEntryWords = 2 };  // OAM words per entry

typedef struct OtherPlayer {
  bool present;
  PlayerPose pose;
} OtherPlayer;

static OtherPlayer s_players[kOtherPlayers_Max];

void OtherPlayers_Clear(void) {
  for (int i = 0; i < kOtherPlayers_Max; i++) {
    s_players[i].present = false;
    OtherSheets_Clear(i);
  }
  OtherLine_Begin();
}

// The OAM priority a floor is drawn with (kPlayerOam_FloorOamPrio).
static int FloorHeight(int floor) {
  static const uint8 kHeight[4] = {2, 1, 3, 2};
  return kHeight[floor & 3];
}

// Above zero when |a| stands nearer the viewer than the place |y| on floor |floor|.
static int Nearer(const PlayerPose *a, int floor, uint16 y) {
  int height = FloorHeight(a->floor) - FloorHeight(floor);
  return height != 0 ? height : (int16)(a->y - y);
}

static void AddSprites(Ppu *ppu, int player, const OwnPlayer *own) {
  const PlayerPose *pose = &s_players[player].pose;
  int left = (int16)(pose->x - own->camera_x), top = (int16)(pose->y - own->camera_y);
  for (int i = 0; i < pose->count; i++) {
    const PoseEntry *e = &pose->entries[i];
    int row = (e->attr >> 1) & 7, priority = (e->attr >> 4) & 3;
    bool blends = row >= 4 && !ppu->blendSomeSprites;
    OtherSprite *sprite = OtherLine_Add();
    if (sprite == NULL) return;
    // The layer type below is the PPU's own: 4 takes part in color math, 6 does not. That is the rows 0-3, and
    // everybody while a frame blends chosen sprites only (Ppu.blendSomeSprites), which a player never is.
    *sprite = (OtherSprite){.x = (int16)(left + e->dx), .y = (int16)(top + e->dy), .size = e->large ? 16 : 8, .player = (uint8)player, .tile = e->tile, .height = (int16)pose->z, .flip_x = (e->attr & 0x40) != 0, .flip_y = (e->attr & 0x80) != 0, .z = (PpuZbufType)(((priority * 4 + 2) << 12) | ((blends ? 4 : 6) << 8) | (0x80 + row * 16)), .colors = OtherPalette_Row(ppu, player, pose, row)};
    for (int q = 0; q < (e->large ? 4 : 1); q++) {
      int chr = (((e->tile >> 4) + (q >> 1)) << 4 | ((e->tile + (q & 1)) & 0xf)) & 0xff;
      sprite->cells[q] = OtherSheets_Tile(ppu, player, pose, chr);
    }
  }
}

// Players to draw now, the nearest first. Returns how many.
static int SortPlayers(int *order) {
  int count = 0;
  for (int i = 0; i < kOtherPlayers_Max; i++) {
    const PlayerPose *pose = &s_players[i].pose;
    if (!s_players[i].present || pose->count == 0) continue;
    int at = count++;
    for (; at > 0 && Nearer(pose, s_players[order[at - 1]].pose.floor, s_players[order[at - 1]].pose.y) > 0; at--)
      order[at] = order[at - 1];
    order[at] = i;
  }
  return count;
}

void GameHook_OtherPlayersHandOver(Ppu *ppu) {
  enum { kFalling,
         kBefore,
         kAfter,
         kParts };
  const bool is_open = OtherPlayers_IsOpen(), has_smoke = Smoke_IsShown() || BirdDraw_IsShown();
  if (!is_open && !has_smoke && !g_other_players_in_frame) return;
  OwnPlayer own = OtherPlayers_Own();
  int order[kOtherPlayers_Max];
  int count = is_open && own.drawn && ppu->mode != 7 ? SortPlayers(order) : 0;
  OtherLine_Begin();
  OtherPalette_FrameBegin();
  const int at[kParts] = {0, own.slot * kEntryWords, (own.slot + kPose_Entries) * kEntryWords};
  for (int part = 0; part < kParts && count != 0; part++) {
    int from = OtherLine_Count();
    for (int i = 0; i < count; i++) {
      const PlayerPose *pose = &s_players[order[i]].pose;
      int mine = pose->flags & kPoseFlag_InFront ? kFalling : Nearer(pose, own.floor, own.y) > 0 ? kBefore
                                                                                                 : kAfter;
      if (mine == part) AddSprites(ppu, order[i], &own);
    }
    OtherLine_Range(at[part], from, OtherLine_Count());
  }
  Smoke_HandOver(ppu);
  BirdDraw_HandOver(ppu);
}

static bool ValidPlayer(int player) {
  return OtherPlayers_IsOpen() && player >= 0 && player < kOtherPlayers_Max;
}

// Player |player| (0 to 6) as the packed pose |block| shows them; NULL takes them out of the picture. Returns
// 1 when taken, 0 while the feature is off or for a block that fails a check, which leaves nobody there.
EMSCRIPTEN_KEEPALIVE
int WasmSetOtherPlayer(int player, const uint8 *block, int length) {
  if (!ValidPlayer(player)) return 0;
  s_players[player].present = block != NULL && length == kPose_Bytes && Pose_Unpack(block, &s_players[player].pose);
  return s_players[player].present;
}

// The ZSPR sheet player |player| wears; NULL puts them back in the stock one. Returns 1 when taken.
EMSCRIPTEN_KEEPALIVE
int WasmSetOtherPlayerSheet(int player, const uint8 *zspr, int length) {
  if (!ValidPlayer(player)) return 0;
  OtherSheets_Clear(player);
  return zspr != NULL && length > 0 && OtherSheets_Set(player, zspr, (size_t)length);
}
