/* @layer core-game-hooks @kind native */
// Two games in the clearing of the flute boy, one per world, once the story of the flute is done.
//
// Light World, "Keep it going": the boy's father sits on the stump. Link keeps a ball going between
// six trees with his sword until every tree is lit (grove_ball.c). Dark World, "Where is he?": the
// bully hides his friend under a pot, mixes the pots, and Link lifts one (grove_pots.c). After every
// round the player takes the Rupees or risks them.
//
// One sprite of the unused type 0xB8 is the host. It runs the whole game and draws everything in it,
// so a round needs no other sprite slot. All its state is GroveState, in work RAM no game code uses, so
// a save state carries a round. The records live in the save block (save_bytes.h).
//
// Gate: the WRAM byte kRam_GroveGames (features.h), one bit a game, kept in step by zelda_rtl.c. It is 0
// unless the player or the seed asks for a game, and always under Vanilla Safe. Every hook below then
// hands back what it was given.
#ifndef GROVE_H
#define GROVE_H

#include "src/types.h"

enum {
  kGroveGame_Ball = 1,
  kGroveGame_Pots = 2,
  kGroveGame_All = 3,
};

enum {
  kGrove_HostType = 0xb8,
  kGrove_LightArea = 0x2a,
  kGrove_DarkArea = 0x6a,
  kGrove_OriginX = 1024,  // both areas share their place in the world
  kGrove_OriginY = 2560,
  kGrove_FootX = 8,       // from Link's own position to the middle of his feet
  kGrove_FootY = 16,
};

// The host's phase. The ones after kGrove_Offer follow a message, so its answer is known in them.
enum {
  kGrove_Wait,
  kGrove_Offer,
  kGrove_Stake,    // pots: the answer is how much
  kGrove_Ready,    // the round gets set up
  kGrove_Play,     // ball: the ball rolls. Pots: they are mixed
  kGrove_Pick,     // pots: Link lifts one
  kGrove_Reveal,   // pots: the lifted pot shows what is under it
  kGrove_Won,      // the round is won, take or go on
  kGrove_Taken,
  kGrove_Lost,
};

enum { kGrove_Trees = 6,
       kGrove_MaxPots = 6 };

typedef struct GroveBall {
  int32 x, y;          // 1/256 px from the area's corner
  int16 dir_x, dir_y;  // a direction of length kGrove_One
  int16 speed;         // 1/256 px a frame
  uint8 z, still, cool, rally, lit, spin;
  int8 z_vel;
  uint8 shake[kGrove_Trees];
  uint8 keeper[kGrove_Trees];  // where in its gap each animal stands, 0 to 255
  uint8 hop[kGrove_Trees];
} GroveBall;

typedef struct GrovePots {
  uint8 count, who, chosen, moves_left, frame, frames;
  uint8 place[kGrove_MaxPots];  // the place each pot stands on
  uint8 a, b, kind, c, d;       // the move under way: two pots, its kind, two more or 0xff
  uint8 friend_z;
} GrovePots;

typedef struct GroveState {
  uint8 magic, host;
  uint8 phase, timer;
  uint8 round, lives;
  uint16 pot, stake;
  uint16 rng;
  uint8 camera, note;
  uint8 given;  // the seed's prize of this round was read
  union {
    GroveBall ball;
    GrovePots pots;
  };
} GroveState;

#define g_grove ((GroveState *)(g_ram + 0x1fe20))

enum { kGrove_One = 1024,
       kGrove_Price = 20,    // of a game while the seed names no other
       kGrove_MostRupees = 9999 };  // the most a wallet can ever hold

// When a host comes: at once, with the flute, or once its bird is awake.
enum { kGroveOpens_Start,
       kGroveOpens_Flute,
       kGroveOpens_Bird };

enum { kGroveTrick_False = 1,  // a move that only pretends
       kGroveTrick_Two = 2,    // two pairs at once
       kGroveTrick_All = 3 };

typedef struct GroveBallRules {
  uint8 opens, balls;
  uint8 speed, speed_up;  // of the plain first round's speed, and more of it every round, in percent
  bool choice;            // take or go on after a round; without it the next round starts by itself
} GroveBallRules;

typedef struct GrovePotRules {
  uint8 opens, fewest, most;
  uint8 moves, most_moves;  // in the first round, and never more than
  uint8 tricks, pays;       // kGroveTrick_*, and what a win multiplies the stake by
} GrovePotRules;

typedef struct GrovePoint {
  int16 x, y;
} GrovePoint;

// The lines of the hosts, in the order of packages/asset-extraction/src/text/data/grove-lines.
enum {
  kGroveLine_BallOffer,   // with the price
  kGroveLine_BallAgain,   // with the best number of rounds and the price
  kGroveLine_NoRupees,    // with the price
  kGroveLine_NotNow,
  kGroveLine_BallWon,     // with the Rupees so far
  kGroveLine_BallTaken,
  kGroveLine_BallLost,
  kGroveLine_BallStory,
  kGroveLine_PotsOffer,
  kGroveLine_PotsAgain,
  kGroveLine_PotsStake,
  kGroveLine_PotsNoRupees,
  kGroveLine_PotsNotNow,
  kGroveLine_PotsWon,
  kGroveLine_PotsTaken,
  kGroveLine_PotsLost,
  kGroveLine_PotsGift,
  kGroveLine_BallOn,      // with the Rupees so far, when a seed leaves no choice
  kGroveLine_Count,
};

// grove_gate.c
// Whether |game| is on, and whether the one of the area Link is in is.
bool Grove_Open(uint8 game);
bool Grove_OpenHere(void);
bool Grove_IsHost(int k);
// The byte this frame should hold (zelda_rtl.c, kCheatWramSlots).
uint8 GameHook_GroveWantedByte(void);
// Puts the host in the list of the two areas (sprite.c, Overworld_LoadSprites).
void GameHook_GroveHostPlace(void);
// The sprite sheets of the two areas with the host's own in the slots they leave free (load_gfx.c).
void GameHook_GroveSheets(uint8 *slot0, uint8 *slot1, uint8 *slot2, uint8 *slot3);
// Whether a person who is in the clearing now is not at his old place (sprite_main.c).
bool GameHook_GroveHostIsAway(int k);

// grove_host.c: runs the host. Call site: sprite_main.c, the handler of type 0xB8.
void GameHook_GroveHost(int k);

// grove_talk.c. A baked line holds three digits; the loaded text gets a fourth one, or loses the zeros
// in front (called by GameHook_CutContentText).
bool Grove_HasLines(void);
void Grove_Say(int line);
void Grove_SayNumber(int line, int number);
bool Grove_Asked(int k, int line);
bool Grove_AskedNumber(int k, int line, int number);
// The refusal of a player who cannot pay: the seed's own line, or |line| with the plain price.
void Grove_Refuse(int game, int line);
void Grove_SetRecord(int rounds);
bool Grove_Choice(int option);
uint8 *Grove_LoadedText(uint8 *end);

// grove_camera.c: holds the view on the clearing during a game. True while it does. Call site:
// overworld.c, Overworld_OperateCameraScroll.
bool GameHook_GroveCamera(void);

// grove_ring.c
extern const GrovePoint kGroveTree[kGrove_Trees];
extern const GrovePoint kGroveNormal[kGrove_Trees];
int Grove_Inside(int gap, int x, int y);
void Grove_KeepLinkIn(void);

// grove_ball.c, grove_ball_move.c, grove_ball_hits.c
void GroveBall_Reset(void);
void GroveBall_Run(int k);
void GroveBall_Toss(void);
void GroveBall_Roll(void);
void GroveBall_Keepers(void);
int GroveBall_Speed(void);
int GroveBall_SpeedOfRally(void);
void GroveBall_TreeHit(int tree);
void GroveBall_Lose(void);
bool GroveBall_HitsLink(void);
GrovePoint GroveBall_KeeperSpot(int gap);

// grove_pots.c, grove_pots_mix.c
void GrovePots_Reset(void);
void GrovePots_Run(int k);
void GrovePots_StartMix(void);
bool GrovePots_Mix(void);
GrovePoint GrovePots_Spot(int pot);
int GrovePots_Facing(void);
void GrovePots_Block(void);

// grove_math.c
uint8 Grove_Random(void);
void Grove_Unit(int x, int y, int16 *out_x, int16 *out_y);
int Grove_Root(int v);
int Grove_LinkX(void);
int Grove_LinkY(void);

// grove_stage.c: one list of pictures a frame, drawn back to front around Link.
void Grove_StageBegin(void);
void Grove_Figure(int z);
void Grove_Picture(int x, int y, int z, uint8 tile, uint8 flags);
void Grove_Shadow(int x, int y, bool large);
void Grove_Small(int x, int y, int z, uint8 tile, uint8 flags);
void Grove_StageEnd(void);
// grove_art.c
uint8 Grove_BallTile(int color);
uint8 Grove_PotTile(void);
// grove_ball_draw.c, grove_pots_draw.c
void GroveBall_Draw(void);
void GrovePots_Draw(void);

// grove_rules.c
const GroveBallRules *Grove_BallRules(void);
const GrovePotRules *Grove_PotRules(void);
int Grove_PrizeEvery(bool dark);
void Grove_Seed(void);

// grove_items.c: the prize a seed set behind the round just won. True while Link takes it.
bool GroveItems_Give(bool dark);

// grove_save.c
int Grove_Best(bool dark);
void Grove_NoteBest(bool dark, int rounds);
bool Grove_FirstWin(bool dark);
void Grove_CountTry(bool dark);
void Grove_Pay(int rupees);
// The most a won game may be worth: what the wallet holds, and never less than the stake.
int Grove_MostWon(int stake);

#endif  // GROVE_H
