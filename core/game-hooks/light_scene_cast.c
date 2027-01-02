/* @layer core-game-hooks @kind native */
// Who stands in the picture: every OAM entry of the frame gets the number of the character that drew it,
// and every character the box of its pixels and how high above the ground it is (light_scene.h).
//
// The owners come from the watch of the sprite packs (sprite_replace_watch.c). Link is not in it: the
// player's own builder marks his body, and his sword, shield and shadow are the unowned entries of the
// twelve that builder writes.
#include "game_hooks_internal.h"
#include "handheld/looks.h"
#include "light_blades.h"
#include "light_hidden.h"
#include "light_parts.h"
#include "light_scene.h"
#include "light_scene_bodies.h"
#include "light_scene_price.h"
#include "other_players.h"
#include "sprite_art_slots.h"
#include "sprite_replace.h"
#include "sprite_replace_table.h"

enum {
  kSlots = 128,
  kOwners = kSlots + kOtherPlayers_Max,
  kLinkSlots = 12,
  kHidden = 0xf0,
  kArmosKnight = 0x53,
  kCampSprite = 0x2b,
  kCampSprite_Flame = 2,
  kCampSprite_Smoke = 3,
  kPixelShare = 64,
};

typedef struct CastFeet {
  int pixels, covered;
} CastFeet;

static LightCast s_cast[kLightCast_Max];
static uint8 s_cast_body[kLightCast_Max];
// How many pixels of the lowest rows there are and how many the picture covers. Each row counts twice as
// much as the one above it.
static CastFeet s_feet[kLightCast_Max];
static int s_count;
// The figures of this picture's own place; behind them stand those of the sleeping places (fluid_light.c).
static int s_own;
static uint8 s_of_slot[kOwners];
static uint16 s_hidden_word[kSlots];
static uint8 s_hidden_high[kSlots];
static uint8 s_hidden[kSlots];
static int s_hidden_count;
static uint8 s_hidden_player;

const LightCast *LightCast_All(int *count) {
  *count = s_count;
  return s_cast;
}

uint8 LightCast_OfSlot(int slot) {
  if (slot == kLightOwner_Air - 1) return kLightCast_Air;
  return slot < 0 || slot >= kOwners ? kLightCast_None : s_of_slot[slot];
}

uint8 LightCast_Hidden(void) { return s_hidden_player; }

void LightCast_Grow(uint8 cast, int x, int y, bool is_covered) {
  LightCast *c = &s_cast[cast - 1];
  CastFeet *feet = &s_feet[cast - 1];
  if (y > c->bottom) {
    feet->pixels /= 2;
    feet->covered /= 2;
  }
  feet->pixels += kPixelShare;
  if (is_covered) feet->covered += kPixelShare;
  if (x < c->left) c->left = (int16)x;
  if (x > c->right) c->right = (int16)x;
  if (y < c->top) c->top = (int16)y;
  if (y > c->bottom) c->bottom = (int16)y;
}

static int JumpHeight(int z) { return z > 0 && z < 0xf0 ? z : 0; }

static int HeightOf(int kind, int slot) {
  if (kind == kReplaceCast_Sprite) return sprite_z[slot & 15];
  if (kind == kReplaceCast_Ancilla) return slot < 10 ? ancilla_z[slot] : 0;
  if (kind == kLightCast_Link) return JumpHeight((int16)link_z_coord > 0 ? BYTE(link_z_coord) : 0);
  return 0;
}

static uint8 NumberOf(int kind, int id, int slot, uint8 body) {
  for (int i = 0; i < s_count; i++)
    if (s_cast[i].kind == kind && s_cast[i].slot == slot && s_cast_body[i] == body) return (uint8)(i + 1);
  if (s_count == kLightCast_Max) return kLightCast_None;
  s_cast_body[s_count] = body;
  s_feet[s_count] = (CastFeet){0, 0};
  s_cast[s_count] = (LightCast){
    .kind = (int16)kind,
    .id = (int16)id,
    .slot = (int16)slot,
    .height = (int16)HeightOf(kind, slot),
    .left = 0x7fff,
    .right = -1,
    .top = 0x7fff,
    .bottom = -1,
    .ground = -1,
    .oval_left = 0x7fff,
    .oval_right = -1,
  };
  return (uint8)++s_count;
}

// The ovals the game draws under a character. The first page of the sprite tiles always holds them: 0x6c is
// half of the large one, 0x28 half of the middle one and 0x38 the small one. On the second page the same
// numbers are parts of pictures: the point of a soldier's sword or the head of an arrow. A tile lent to an
// item of the seed (sprite_art_slots.c) shows that item for as long.
static bool IsOvalCell(uint8 cell) { return cell == 0x6c || cell == 0x28 || cell == 0x38; }

// The Armos Knights bring a disc of their own, in two halves of the second page.
static bool IsArmosDisc(const OamEnt *entry, const uint8 *owner) {
  return entry->charnum == 0xe4 && owner[0] == kReplaceCast_Sprite && owner[1] == kArmosKnight;
}

static bool IsOval(const OamEnt *entry, const uint8 *owner) {
  return (entry->flags & 1) ? IsArmosDisc(entry, owner) : IsOvalCell(entry->charnum) && !GameHook_IsLentArtTile(entry->charnum);
}

// The lowest row of the oval with a pixel in it, in rows of the picture.
static int OvalRow(const Ppu *ppu, int slot) {
  const OamEnt *entry = (const OamEnt *)&ppu->oam[slot * 2];
  const bool large = (ppu->oam[0x100 + (slot >> 3)] >> ((slot & 7) * 2 + 1)) & 1;
  const uint16 first = (entry->flags & 1) ? ppu->objTileAdr2 : ppu->objTileAdr1;
  const int top = LightParts_PictureY(ppu, slot, entry->y);
  for (int row = large ? 15 : 7; row >= 0; row--) {
    const int word = first + entry->charnum * 16 + (row >> 3) * 256 + (row & 7);
    if (ppu->vram[word & 0x7fff] | ppu->vram[(word + 8) & 0x7fff])
      return top + row;
  }
  return -1;
}

// The first column of the oval in the picture.
static int OvalLeft(const Ppu *ppu, int slot) {
  const int ninth = (ppu->oam[0x100 + (slot >> 3)] >> ((slot & 7) * 2)) & 1;
  return LightParts_PictureX(ppu, slot, ppu->oam[slot * 2] & 0xff, ninth != 0);
}

// The large ovals come in two halves, so an oval grows by each part.
static void GrowOval(uint8 number, int left, int width) {
  LightCast *c = &s_cast[number - 1];
  if (left < c->oval_left) c->oval_left = (int16)left;
  if (left + width - 1 > c->oval_right) c->oval_right = (int16)(left + width - 1);
}

static void Hide(Ppu *ppu, int slot) {
  s_hidden[s_hidden_count] = (uint8)slot;
  s_hidden_word[s_hidden_count] = ppu->oam[slot * 2];
  s_hidden_high[s_hidden_count++] = ppu->oamHighY[slot];
  ppu->oam[slot * 2] = (uint16)(kHidden << 8 | (ppu->oam[slot * 2] & 0xff));
  ppu->oamHighY[slot] = 0;
}

// The lowest row of an other player's oval with a pixel in it, in rows of the picture.
static int OtherOvalRow(const Ppu *ppu, const OtherSprite *oval) {
  const int shift = ppu->lockShiftSomeFixed && ppu->oamLockFixed[OtherPlayers_Own().slot] ? 0 : ppu->cameraLockShiftY;
  for (int row = oval->size - 1; row >= 0; row--) {
    const uint16 *line = oval->cells[(row >> 3) * 2] + (row & 7);
    if (line[0] | line[8]) return oval->y + row + ppu->extraTopBottom + shift;
  }
  return -1;
}

static bool HidesOvals(void) {
  return (g_light_scene_flags & (kLightScene_HideOvals | kLightScene_KeepOvals)) == kLightScene_HideOvals;
}

// They are drawn beside the OAM, so they get their numbers here; their ovals go like all others.
static void AddOthers(const Ppu *ppu) {
  if (!g_other_players_in_frame) return;
  OtherSprite *sprite = OtherLine_All();
  for (int i = OtherLine_Count(); i > 0; i--, sprite++) {
    const uint8 number = NumberOf(kLightCast_Other, sprite->player, sprite->player, kLightBody_Whole);
    if (number == kLightCast_None) continue;
    s_of_slot[kSlots + sprite->player] = number;
    s_cast[number - 1].height = (int16)JumpHeight(sprite->height);
    if (!IsOvalCell(sprite->tile)) continue;
    s_cast[number - 1].ground = (int16)OtherOvalRow(ppu, sprite);
    if (HidesOvals()) sprite->size = 0;
  }
}

// The flame and the smoke of the camp below the bridge are sprites of the sleeper's kind.
static bool IsCampfire(const uint8 *owner) {
  if (owner[0] != kReplaceCast_Sprite || owner[1] != kCampSprite) return false;
  const uint8 part = sprite_subtype2[owner[3] & 15];
  return part == kCampSprite_Flame || part == kCampSprite_Smoke;
}

void LightCast_Begin(Ppu *ppu) {
  const int link = sort_sprites_offset_into_oam_buffer >> 2;
  s_count = s_hidden_count = 0;
  memset(s_of_slot, kLightCast_None, sizeof(s_of_slot));
  LightBodies_Begin(ppu);
  for (int slot = 0; slot < kSlots; slot++) {
    const OamEnt *entry = (const OamEnt *)&ppu->oam[slot * 2];
    if (LightParts_IsHidden(ppu, slot, entry->y)) continue;
    const int drawn = Looks_DrawnFor(slot);
    const uint8 *owner = ReplaceWatch_Owner(drawn);
    const bool nobody = owner[0] == 0xff;
    const bool is_link = g_oam_player[drawn] || (nobody && drawn >= link && drawn < link + kLinkSlots);
    if (nobody && !is_link) continue;
    if (!is_link && LightPrice_Is(owner, entry->y)) continue;
    if (!is_link && owner[0] == kReplaceCast_Sprite && LookFlames_IsInTheDark(owner[1])) continue;
    const uint8 number = is_link ? NumberOf(kLightCast_Link, 0, 0, kLightBody_Whole) : NumberOf(owner[0], owner[1], owner[3], LightBodies_Of(drawn));
    if (number != kLightCast_None && LightBodies_Height(drawn) >= 0) s_cast[number - 1].height = (int16)LightBodies_Height(drawn);
    if (is_link && LightBlades_AreHidden(entry)) {
      Hide(ppu, slot);
      continue;
    }
    if (IsOval(entry, owner)) {
      if (number != kLightCast_None) {
        const int size = (ppu->oam[0x100 + (slot >> 3)] >> ((slot & 7) * 2 + 1)) & 1 ? 16 : 8;
        s_cast[number - 1].ground = (int16)OvalRow(ppu, slot);
        GrowOval(number, OvalLeft(ppu, slot), size);
      }
      if (HidesOvals()) Hide(ppu, slot);
      continue;
    }
    if ((g_light_scene_flags & kLightScene_OwnFire) && IsCampfire(owner)) Hide(ppu, slot);
    s_of_slot[slot] = number;
  }
  s_hidden_player = LightHidden_Begin(ppu) ? NumberOf(kLightCast_Link, 0, 0, kLightBody_Whole) : kLightCast_None;
  if (s_hidden_player != kLightCast_None) s_cast[s_hidden_player - 1].hidden = 1;
  AddOthers(ppu);
  LightParts_Keep(ppu);
}

int LightCast_Append(const LightCast *more, int count) {
  const int first = s_own = s_count;
  for (int i = 0; i < count && s_count < kLightCast_Max; i++) s_cast[s_count++] = more[i];
  return first;
}

int LightCast_Own(void) { return s_own; }

void LightCast_End(Ppu *ppu) {
  for (int i = 0; i < s_own; i++) s_cast[i].under = s_feet[i].covered * 2 > s_feet[i].pixels;
  for (int i = 0; i < s_hidden_count; i++) {
    ppu->oam[s_hidden[i] * 2] = s_hidden_word[i];
    ppu->oamHighY[s_hidden[i]] = s_hidden_high[i];
  }
  s_hidden_count = 0;
}
