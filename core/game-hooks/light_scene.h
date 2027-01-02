/* @layer core-game-hooks @kind native */
// Light of the scene: what the host's light picture needs to know about a drawn frame that the finished
// picture no longer says. For every pixel, which layer it came from and whose sprite it is; for every
// character on screen, where its foot stands; and the tiles of the whole overworld area.
//
// Nothing here writes the game's memory. Off, no hook does more than test one flag, and the frame is the
// same byte for byte. On, the picture differs in one thing, and only when the host asks for it: the small
// oval shadows of the game are left out, because the characters cast shadows in their own shape then, and
// with them the shadows painted into the pictures (light_unpaint.h).
#ifndef GAME_HOOKS_LIGHT_SCENE_H
#define GAME_HOOKS_LIGHT_SCENE_H

#include "src/types.h"

struct Ppu;

enum {
  kLightScene_Record = 1,
  kLightScene_HideOvals = 2,
  // Names the room Link is in, too. Without it a room is reported as no place at all.
  kLightScene_Rooms = 4,
  // Keeps a dark room as it is painted, before the game darkens it (light_scene_plain.h).
  kLightScene_Plain = 8,
  // Keeps the color number of every pixel, too (light_scene_entries.h).
  kLightScene_Entries = 16,
  // Draws Link walking where he swims; the host hides what is under water.
  kLightScene_Wading = 32,
  // The shadows painted into the ground's own pictures stay, for a light without shadows of the land.
  kLightScene_KeepPainted = 64,
  // Leaves out the grass drawn over Link's feet; the host draws the blades in front of him (light_blades.h).
  kLightScene_Blades = 128,
  // With HideOvals: the painted shadows go, the ovals stay, for a host that casts no shadows of characters.
  kLightScene_KeepOvals = 256,
  // The host draws the fires that stand somewhere, so the game's own flames there go.
  kLightScene_OwnFire = 512,
};

enum {
  kLightCast_Max = 48,
  // Not a number of the cast: a sprite pixel of a drawing that is no character (a splash, a spark).
  kLightCast_None = 0,
  // Not one either: smoke, which hangs in the air before things. No shadow of the ground or of a thing lies on it.
  kLightCast_Air = 255,
};

// Kinds 0 to 5 are the draws of sprite_replace.h; an Other is a player of another game (other_players.h).
enum {
  kLightCast_Link = 16,
  kLightCast_Other = 17,
};

// An owner is an OAM slot and 1; the other players follow behind the last slot.
enum { kLightOwner_Others = 129,
       kLightOwner_Air = 255 };

// |ground| is the row the game's own oval says the character stands on, or -1 without an oval. The oval
// is as wide as the character, without what it holds. |under| is 1 while the picture covers
// its feet: a guard below a walkway, Link inside a doorway. |hidden| is 1 for the player whose body the game
// does not draw while his shadow stays (light_hidden.h).
typedef struct LightCast {
  int16 kind, id, slot, height;
  int16 left, right, top, bottom;
  int16 ground, oval_left, oval_right;
  int16 under, hidden;
} LightCast;

extern uint16 g_light_scene_flags;
// The owner of each pixel of the sprite line being evaluated, or NULL while nothing is recorded.
extern uint8 *g_light_owner_line;

// Around the draw of a frame (ZeldaDrawPpuFrame).
void GameHook_LightSceneBegin(struct Ppu *ppu, int rows);
void GameHook_LightSceneEnd(struct Ppu *ppu);
// Before a line's sprites are evaluated, and after its main screen is composed.
void GameHook_LightSceneSprites(void);
void GameHook_WadingPose(uint8 *group, uint8 *step);
void GameHook_LightSceneLine(const struct Ppu *ppu, int y);
// Where the line's colors go before any color math, four bytes a pixel, or NULL when nobody keeps them.
uint8 *GameHook_LightScenePlainRow(const struct Ppu *ppu, int y);

// Notes the place, the story and the brightness of the frame about to be drawn (light_scene.c).
void LightScene_KeepPlace(const struct Ppu *ppu);

// The cast of the frame (light_scene_cast.c).
void LightCast_Begin(struct Ppu *ppu);
// Adds figures of other places in the picture to the list; gives back how many stood in it before.
int LightCast_Own(void);  // how many of the list are the true picture's own figures
int LightCast_Append(const LightCast *more, int count);
void LightCast_End(struct Ppu *ppu);
// The cast number of an OAM slot, 1 and up, or kLightCast_None.
uint8 LightCast_OfSlot(int slot);
void LightCast_Grow(uint8 cast, int x, int y, bool is_covered);
// The number of the player while he is hidden, or kLightCast_None.
uint8 LightCast_Hidden(void);
const LightCast *LightCast_All(int *count);

#endif  // GAME_HOOKS_LIGHT_SCENE_H
