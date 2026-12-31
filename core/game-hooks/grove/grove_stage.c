/* @layer core-game-hooks @kind native */
// The pictures of one frame of the clearing. Each is given with the point it stands on. At the end the
// list is drawn from the front to the back: a lower OAM slot lies in front, and the pictures close to
// Link go into the region before or behind his own slots, as the game does with its own people.
#include "grove_internal.h"
#include "sprite_replace_table.h"

enum {
  kMaxPictures = 64,
  kSlotBytes = 4,
  kNearX = 22,
  kNearY = 34,
  kLinkFeet = 7,       // from the middle of his body to the line he stands on
  kShadowTile = 0x6c,
  kShadowSmall = 0x38,
  kShadowFlags = 0x28,
};

typedef struct Picture {
  int16 x, y, depth;  // the picture's corner in the area, and the line it stands on
  uint8 tile, flags, big;
  uint8 figure, height;  // whose it is, and how high he is above the ground
} Picture;

static Picture g_list[kMaxPictures];
static int g_count;
static uint8 g_figure, g_height;

void Grove_StageBegin(void) { g_count = g_figure = g_height = 0; }

// Everything up to the next call is one figure, |z| above the ground. All of them are one sprite of the game,
// so the light would take them for one body.
void Grove_Figure(int z) {
  g_figure++;
  g_height = (uint8)IntMax(z, 0);
}

static void Add(int x, int y, int depth, uint8 tile, uint8 flags, uint8 big) {
  if (g_count < kMaxPictures) g_list[g_count++] = (Picture){(int16)x, (int16)y, (int16)depth, tile, flags, big, g_figure, g_height};
}

// A 16x16 picture that stands on (x, y), |z| above the ground.
void Grove_Picture(int x, int y, int z, uint8 tile, uint8 flags) { Add(x - 8, y - 16 - z, y, tile, flags, 2); }

// An 8x8 picture whose middle is at (x, y).
void Grove_Small(int x, int y, int z, uint8 tile, uint8 flags) { Add(x - 4, y - 4 - z, y, tile, flags, 0); }

// The game's own shadow under (x, y): behind everything else.
void Grove_Shadow(int x, int y, bool large) {
  if (large) Add(x - 8, y - 10, 0, kShadowTile, kShadowFlags, 2);
  else Add(x - 4, y - 5, 0, kShadowSmall, kShadowFlags, 0);
}

static void Emit(const Picture *p) {
  int foot = p->depth ? p->depth : p->y + 10;
  int dx = p->x + (p->big ? 8 : 4) - Grove_LinkX(), dy = foot - (Grove_LinkY() + kLinkFeet);
  bool near = dx > -kNearX && dx < kNearX && dy > -kNearY && dy < kNearY;
  if (!near) Oam_AllocateFromRegionA(kSlotBytes);
  else if (p->depth != 0 && dy > 0) Oam_AllocateFromRegionC(kSlotBytes);
  else Oam_AllocateFromRegionB(kSlotBytes);
  uint16 x = (uint16)(p->x + kGrove_OriginX - BG2HOFS_copy2), y = (uint16)(p->y + kGrove_OriginY - BG2VOFS_copy2);
  ReplaceWatch_Figure(GetOamCurPtr(), p->figure, p->height);
  SetOamHelper0(GetOamCurPtr(), x, y, p->tile, p->flags, p->big);
}

void Grove_StageEnd(void) {
  for (int i = 1; i < g_count; i++) {
    Picture p = g_list[i];
    int j = i;
    for (; j > 0 && g_list[j - 1].depth < p.depth; j--) g_list[j] = g_list[j - 1];
    g_list[j] = p;
  }
  for (int i = 0; i < g_count; i++) Emit(&g_list[i]);
}
