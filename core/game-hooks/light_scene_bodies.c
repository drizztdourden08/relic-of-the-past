/* @layer core-game-hooks @kind native */
// Which entries of a sprite are one body (light_scene_bodies.h). Four large entries in a square are one,
// every other large entry is its own, and a small one belongs to the large one it lies on. A trooper with a
// ball keeps his own body; only the ball and the links of its chain leave it.
#include "game_hooks_internal.h"
#include "light_scene_bodies.h"
#include "sprite_replace.h"
#include "sprite_replace_table.h"

enum {
  kSlots = 128,
  kSquare = 4,
  kNear = 12,
  kFar = 0x7fff,
  kOvalDrop = 10,
  kMoldorm = 0x09,
  kTrooper = 0x6a,
  kHelmasaurKing = 0x92,
};

typedef struct Piece {
  int16 x, y;
  uint8 sprite, slot, tile;
  bool is_large, is_oval;
} Piece;

static Piece s_piece[kSlots];
static uint8 s_body[kSlots], s_next[16];
static int16 s_height[kSlots];

static bool HasBodies(uint8 sprite) {
  switch (sprite) {
    case 0x09:
    case 0x18:
    case 0x54:
    case kTrooper:
    case kHelmasaurKing:
    case 0xca:
    case 0xcb:
    case 0xcc:
    case 0xcd:
    case 0xcf:
      return true;
  }
  return false;
}

static bool LeavesTheBody(const Piece *p) {
  if (p->sprite == kTrooper) return p->tile == 0x2a || p->tile == 0x3f;
  if (p->sprite == kHelmasaurKing) return p->tile == 0xe4 || p->tile == 0xac;
  return true;
}

// Eyes and jaws are part of the head they lie on, however large they are drawn.
static bool LiesOnAnother(const Piece *p) {
  if (!p->is_large) return true;
  if (p->sprite == kMoldorm) return p->tile == 0xaa || p->tile == 0xa8 || p->tile == 0x8a;
  return p->sprite >= 0xcb && p->sprite <= 0xcd && p->tile == 0x0a;
}

static bool SameSprite(const Piece *a, const Piece *b) { return a->sprite == b->sprite && a->slot == b->slot; }

// Four entries in a row whose corners make a square, as the big heads and rings are drawn.
static bool IsSquare(const Piece *p) {
  const int side = p[1].x - p[0].x;
  if (side < kNear || side > 16) return false;
  for (int i = 0; i < kSquare; i++) {
    if (!SameSprite(p, &p[i]) || !p[i].is_large || p[i].is_oval) return false;
    if (p[i].x != p[0].x + (i & 1) * side || p[i].y != p[0].y + (i >> 1) * side) return false;
  }
  return true;
}

static void Read(const Ppu *ppu, int slot) {
  const OamEnt *entry = (const OamEnt *)&ppu->oam[slot * 2];
  const uint8 *owner = ReplaceWatch_Owner(slot);
  const int high = ppu->oam[0x100 + (slot >> 3)] >> ((slot & 7) * 2);
  Piece *p = &s_piece[slot];
  *p = (Piece){.sprite = 0xff};
  if (owner[0] != kReplaceCast_Sprite || !HasBodies(owner[1])) return;
  p->x = (int16)(entry->x + ((high & 1) ? 256 : 0) + (int8_t)ppu->oamHighX[slot] * 512);
  p->y = (int16)(entry->y + (ppu->oamHighY[slot] ? (int8_t)(uint8_t)(ppu->oamHighY[slot] - 0x80) * 256 : 0));
  p->sprite = owner[1];
  p->slot = owner[3] & 15;
  p->tile = entry->charnum;
  p->is_large = (high & 2) != 0;
  p->is_oval = !(entry->flags & 1) && entry->charnum == 0x6c;
}

static int Middle(const Piece *p) { return p->x + (p->is_large ? 8 : 4); }
static int Level(const Piece *p) { return p->y + (p->is_large ? 8 : 4); }

// The body nearest to a small entry or an oval. |down| lets an oval lie any way below its body.
static int Nearest(const Piece *p, bool down) {
  int best = -1, least = kFar;
  for (int i = 0; i < kSlots; i++) {
    const Piece *q = &s_piece[i];
    if (q->sprite == 0xff || !s_body[i] || !q->is_large || q->is_oval || !SameSprite(p, q)) continue;
    const int across = abs(Middle(p) - Middle(q)), along = abs(Level(p) - Level(q));
    const int away = down ? across * 4 + along : across + along;
    if (down ? across > 4 : (across > kNear || along > kNear)) continue;
    if (away < least) {
      least = away;
      best = i;
    }
  }
  return best;
}

static void NameLarge(void) {
  for (int i = 0; i < kSlots; i++) {
    const Piece *p = &s_piece[i];
    if (p->sprite == 0xff || p->is_oval || LiesOnAnother(p) || !LeavesTheBody(p)) continue;
    const int count = i + kSquare <= kSlots && IsSquare(p) ? kSquare : 1;
    const uint8 body = ++s_next[p->slot];
    for (int j = 0; j < count; j++) s_body[i + j] = body;
    i += count - 1;
  }
}

static void NameSmall(void) {
  for (int i = 0; i < kSlots; i++) {
    const Piece *p = &s_piece[i];
    if (p->sprite == 0xff || p->is_oval || !LiesOnAnother(p) || !LeavesTheBody(p)) continue;
    const int on = Nearest(p, false);
    s_body[i] = on >= 0 ? s_body[on] : ++s_next[p->slot];
  }
}

static void NameOvals(void) {
  for (int i = 0; i < kSlots; i++) {
    const Piece *p = &s_piece[i];
    if (p->sprite == 0xff || !p->is_oval) continue;
    const int over = Nearest(p, true);
    if (over < 0) continue;
    s_body[i] = s_body[over];
    const int height = p->y - kOvalDrop - s_piece[over].y;
    s_height[i] = s_height[over] = (int16)(height > 0 ? height : 0);
  }
}

// A draw of ours that makes several figures says itself which entry is whose (ReplaceWatch_Figure).
static void NameFigures(void) {
  for (int slot = 0; slot < kSlots; slot++) {
    int height;
    const uint8 figure = ReplaceWatch_FigureOf(slot, &height);
    if (!figure) continue;
    s_body[slot] = figure;
    s_height[slot] = (int16)height;
  }
}

void LightBodies_Begin(const Ppu *ppu) {
  memset(s_body, kLightBody_Whole, sizeof(s_body));
  memset(s_next, 0, sizeof(s_next));
  for (int slot = 0; slot < kSlots; slot++) {
    s_height[slot] = -1;
    Read(ppu, slot);
  }
  NameLarge();
  NameSmall();
  NameOvals();
  NameFigures();
}

uint8 LightBodies_Of(int slot) { return s_body[slot]; }

int LightBodies_Height(int slot) { return s_height[slot]; }
