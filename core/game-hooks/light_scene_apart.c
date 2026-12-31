/* @layer core-game-hooks @kind native */
// Which entries of a sprite are one figure (light_scene_apart.h): the ones that touch, or nearly do. An
// oval belongs to the figure above it.
#include "game_hooks_internal.h"
#include "light_scene.h"
#include "light_scene_apart.h"
#include "light_scene_bodies.h"
#include "sprite_replace.h"
#include "sprite_replace_table.h"

enum {
  kSlots = 128,
  kSprites = 16,
  kNobody = 0xff,
  kHiddenRow = 0xf0,
  kApart = 8,       // empty pixels between two figures
  kOvalSide = 4,    // how far an oval may stick out beside its figure
  kOvalRise = 6,    // an oval's top above the feet that stand on it
};

typedef struct Piece {
  int16 x, y;
  uint8 sprite, size;
  bool is_oval;
} Piece;

typedef struct Figure {
  int16 left, right, bottom;
} Figure;

static Piece s_piece[kSlots];
static uint8 s_figure[kSlots], s_waiting[kSlots];

static Piece Read(const Ppu *ppu, int slot) {
  const OamEnt *entry = (const OamEnt *)&ppu->oam[slot * 2];
  const uint8 *owner = ReplaceWatch_Owner(slot);
  const int high = ppu->oam[0x100 + (slot >> 3)] >> ((slot & 7) * 2);
  if (owner[0] != kReplaceCast_Sprite || LightBodies_Knows(owner[1])) return (Piece){.sprite = kNobody};
  if (entry->y == kHiddenRow && !ppu->oamHighY[slot]) return (Piece){.sprite = kNobody};
  return (Piece){
    .x = (int16)(entry->x + ((high & 1) ? 256 : 0) + (int8_t)ppu->oamHighX[slot] * 512),
    .y = (int16)(entry->y + (ppu->oamHighY[slot] ? (int8_t)(uint8_t)(ppu->oamHighY[slot] - 0x80) * 256 : 0)),
    .sprite = owner[3] & (kSprites - 1),
    .size = (high & 2) ? 16 : 8,
    .is_oval = LightCast_IsOval(entry, owner),
  };
}

// Without a wide view the places run around the edge of the picture, so the short way counts.
static int Way(int from, int to, int round) {
  const int way = to - from;
  return round ? ((way + round / 2) & (round - 1)) - round / 2 : way;
}

static int Gap(int way, int size, int other) { return way >= 0 ? way - size : -way - other; }

static bool Touch(const Ppu *ppu, const Piece *a, const Piece *b) {
  const int across = Way(a->x, b->x, ppu->extraLeftRight ? 0 : 512), down = Way(a->y, b->y, ppu->extraTopBottom ? 0 : 256);
  return Gap(across, a->size, b->size) < kApart && Gap(down, a->size, b->size) < kApart;
}

// Gives |slot| and all that hang together with it the number |figure|.
static void Spread(const Ppu *ppu, int slot, uint8 figure) {
  int count = 0;
  s_waiting[count++] = (uint8)slot;
  s_figure[slot] = figure;
  while (count > 0) {
    const Piece *from = &s_piece[s_waiting[--count]];
    for (int i = 0; i < kSlots; i++) {
      const Piece *p = &s_piece[i];
      if (s_figure[i] || p->is_oval || p->sprite != from->sprite || !Touch(ppu, from, p)) continue;
      s_figure[i] = figure;
      s_waiting[count++] = (uint8)i;
    }
  }
}

static Figure BoxOf(int sprite, uint8 figure) {
  Figure box = {0x7fff, -0x7fff, -0x7fff};
  for (int i = 0; i < kSlots; i++) {
    const Piece *p = &s_piece[i];
    if (p->sprite != sprite || p->is_oval || s_figure[i] != figure) continue;
    box.left = (int16)IntMin(box.left, p->x);
    box.right = (int16)IntMax(box.right, p->x + p->size);
    box.bottom = (int16)IntMax(box.bottom, p->y + p->size);
  }
  return box;
}

// Hands an oval to the lowest figure right above it, and tells that figure how high it is.
static void NameOval(int slot, int figures, int16 *height) {
  const Piece *p = &s_piece[slot];
  const int middle = p->x + p->size / 2;
  int best = 0, least = 0x7fff;
  for (int figure = 1; figure <= figures; figure++) {
    const Figure box = BoxOf(p->sprite, (uint8)figure);
    const int above = p->y + kOvalRise - box.bottom;
    if (middle < box.left - kOvalSide || middle > box.right + kOvalSide || above < -p->size || above >= least) continue;
    least = above;
    best = figure;
  }
  if (best == 0) return;
  for (int i = 0; i < kSlots; i++)
    if (s_piece[i].sprite == p->sprite && (i == slot || s_figure[i] == best)) height[i] = (int16)IntMax(least, 0);
  s_figure[slot] = (uint8)best;
}

static void NameSprite(const Ppu *ppu, int sprite, uint8 *body, int16 *height) {
  int figures = 0;
  for (int i = 0; i < kSlots; i++)
    if (s_piece[i].sprite == sprite && !s_piece[i].is_oval && !s_figure[i]) Spread(ppu, i, (uint8)++figures);
  if (figures < 2) return;
  for (int i = 0; i < kSlots; i++)
    if (s_piece[i].sprite == sprite && s_piece[i].is_oval) NameOval(i, figures, height);
  for (int i = 0; i < kSlots; i++)
    if (s_piece[i].sprite == sprite) body[i] = s_figure[i];
}

void LightApart_Name(const Ppu *ppu, uint8 *body, int16 *height) {
  uint16 sprites = 0;
  memset(s_figure, 0, sizeof(s_figure));
  for (int slot = 0; slot < kSlots; slot++) {
    s_piece[slot] = Read(ppu, slot);
    if (s_piece[slot].sprite != kNobody) sprites |= (uint16)(1 << s_piece[slot].sprite);
  }
  for (int sprite = 0; sprite < kSprites; sprite++)
    if (sprites >> sprite & 1) NameSprite(ppu, sprite, body, height);
}
