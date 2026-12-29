/* @layer core-game-hooks @kind native */
/**
 * The second cartridge's last boss, shared between its files.
 *
 * The boss is sprite type 0xF6, hosted on an engine type (gba_hosted_sprites.c). It is drawn as the
 * player in one of four palettes and comes four times in a row. Every value it remembers lives in
 * the sprite's own slot arrays, so a saved state holds the whole fight and no saved struct grows.
 */
#ifndef ZELDA3_GBA_DARK_LINK_INTERNAL_H_
#define ZELDA3_GBA_DARK_LINK_INTERNAL_H_

#include "gba_alttp_internal.h"
#include "src/sprite.h"
#include "src/variables.h"

enum {
  kDarkLinkType = 0xf6,
  kDarkLinkPhases = 4,
  kDarkLinkLastPhase = 3,
  kDlDamageClasses = 16,
};

// The cartridge's routine numbers (its table at 0x0817D854), then the scene after the last win.
enum {
  kDl_Idle,
  kDl_Walk,
  kDl_Slash,
  kDl_SpinDash,
  kDl_Leap,
  kDl_Hit,
  kDl_Charge,
  kDl_Arrive,
  kDl_Defeat,
  kDl_JumpBack,
  kDl_ShotSlash,
  kDl_Intro,
  kDl_Counter,
  kDl_WinScene,
  kDl_StateCount,
};

// The player's own pose numbers, as the player's draw routine counts them.
enum {
  kDlPose_Walk = 0,
  kDlPose_SwordOut = 2,
  kDlPose_Fall = 4,
  kDlPose_Recoil = 5,
  kDlPose_Land = 10,
  kDlPose_Spin = 0xf,
  kDlPose_Leap = 0x15,
  kDlPose_Twirl = 0x1b,
  kDlPose_Slash = 0x27,
};

// Facing, counted as the player's own: the cartridge keeps twice this number.
enum { kDlFace_Up,
       kDlFace_Down,
       kDlFace_Left,
       kDlFace_Right };

// Offsets into kGbaAssetDarkLink: the cartridge's block 0x0817D6A0 to 0x0817D854, then the four
// swords' block 0x081804C0 to 0x08180528, six tiles of the sheet at 0x0823482C and the four
// swords' colour rows from 0x083BF978. The two speed tables are indexed by facing.
enum {
  kDlTab_Palettes = 0x000,
  kDlTab_ShotOffsets = 0x080,
  kDlTab_HitX = 0x098,
  kDlTab_HitY = 0x0e0,
  kDlTab_SpinFrames = 0x128,
  kDlTab_SpinTimers = 0x158,
  kDlTab_LeapFrames = 0x164,
  kDlTab_LeapTimers = 0x169,
  kDlTab_LastLeapTimers = 0x16e,
  kDlTab_ChargeSpeedX = 0x173,
  kDlTab_ChargeSpeedY = 0x177,
  kDlTab_ChargeAimX = 0x17b,
  kDlTab_ChargeAimY = 0x17f,
  kDlTab_SpawnPoints = 0x184,
  kDlTab_DefeatFrames = 0x194,
  kDlTab_DefeatTimers = 0x1a3,
  kDlTab_JumpBackTimers = 0x1b2,
  kDlTab_SwordPlaces = 0x1b4,
  kDlTab_SwordCorners = 0x1c4,
  kDlTab_SwordWaits = 0x1d4,
  kDlTab_Sine = 0x1dc,
  kDlTab_SwordTiles = 0x21c,
  kDlTab_SwordColours = 0x2dc,
  kDlTab_Size = 0x35c,
};

// The cartridge's sound numbers (gba_sound_ids.c pairs them with the engine's).
enum {
  kDlSound_Land = 0x0d,
  kDlSound_Vanish = 0x14,
  kDlSound_Appear = 0x15,
  kDlSound_Dash = 0x1a,
  kDlSound_JumpBack = 0x1d,
  kDlSound_Slam = 0x29,
  kDlSound_Defeat = 0x60,
  kDlSound_Slash = 0x6a,
  kDlSound_Spin = 0x6b,
  kDlSound_Leap = 0x6c,
  kDlSound_WallHit = 0x78,
};

// What the cartridge keeps per boss. Its three counters at 0xF62, 0xF72 and 0xF82 are a, b and c;
// its five bytes at 0x02010990 are pose, phase, untouchable, hidden and the charge watch.
#define dl_state(k) sprite_ai_state[k]
#define dl_a(k) sprite_A[k]
#define dl_b(k) sprite_B[k]
#define dl_c(k) sprite_C[k]
#define dl_frame(k) sprite_graphics[k]
#define dl_facing(k) sprite_D[k]
#define dl_timer(k) sprite_delay_main[k]
#define dl_pose(k) sprite_head_dir[k]
#define dl_phase(k) sprite_G[k]
#define dl_untouchable(k) sprite_anim_clock[k]
#define dl_charge_watch(k) sprite_unk3[k]
#define dl_hidden(k) sprite_subtype2[k]
#define dl_shake(k) sprite_delay_aux4[k]

typedef struct DlPoint {
  int x, y;
} DlPoint;

/** The boss's tables, or NULL when the supplement does not carry them. */
const uint8 *GbaDarkLink_Tables(void);
uint8 GbaDarkLink_Byte(int offset);
uint16 GbaDarkLink_Word(int offset);
/** A point of the arena from the cartridge's tables, moved to the room the sprite stands in. */
uint16 GbaDarkLink_RoomX(int k, uint16 cartridge_x);
uint16 GbaDarkLink_RoomY(int k, uint16 cartridge_y);
uint32 GbaDarkLink_DistanceSquared(int k);
bool GbaDarkLink_PlayerHoldsCharge(void);
bool GbaDarkLink_PlayerSpins(void);
bool GbaDarkLink_IsLastPhase(int k);
void GbaDarkLink_AimAt(int k, uint16 x, uint16 y, uint8 speed);
void GbaDarkLink_AimAtPlayer(int k, uint8 speed);
void GbaDarkLink_FacePlayer(int k);
void GbaDarkLink_Halt(int k);
void GbaDarkLink_Poof(int k);
void GbaDarkLink_SetTouchDamage(int k, uint8 damage_class);

void GbaDarkLink_Stand(int k, uint8 timer);
void GbaDarkLink_Arrive(int k, uint8 timer);
void GbaDarkLink_StartDefeat(int k);
void GbaDarkLink_StartSlash(int k);
void GbaDarkLink_StartSpinDash(int k);
void GbaDarkLink_StartLeap(int k);
void GbaDarkLink_StartCharge(int k);
void GbaDarkLink_StartJumpBack(int k);
void GbaDarkLink_StartShotSlash(int k);
void GbaDarkLink_StartCounter(int k, uint8 kind);
void GbaDarkLink_StartWinScene(int k);
void GbaDarkLink_SpawnNext(int k);

/** The attack box of this frame against the player: a box of `size` at the sprite plus an offset. */
void GbaDarkLink_StrikePlayer(int k, int dx, int dy, uint8 size);
/** The sword box of the frame on show, from the cartridge's tables. The player's sword can stop it. */
void GbaDarkLink_SwordStrike(int k, bool can_be_parried);

/** The shot of the last one's slash. */
void GbaDarkLink_Shoot(int k);
/** Swap the host type's damage row for the cartridge's sixteen classes, and back. */
void GbaDarkLink_PutOwnDamage(int k, uint8 *engine_row);
void GbaDarkLink_PutEngineDamage(int k, const uint8 *engine_row);
/** The scene before the fight. True once it is over. */
bool GbaDarkLink_IntroScene(int k);

void GbaDarkLink_Idle(int k);
void GbaDarkLink_Walk(int k);
void GbaDarkLink_Slash(int k);
void GbaDarkLink_SpinDash(int k);
void GbaDarkLink_Leap(int k);
void GbaDarkLink_Hit(int k);
void GbaDarkLink_Charge(int k);
void GbaDarkLink_Arriving(int k);
void GbaDarkLink_Defeat(int k);
void GbaDarkLink_JumpBack(int k);
void GbaDarkLink_ShotSlash(int k);
void GbaDarkLink_Intro(int k);
void GbaDarkLink_Counter(int k);
void GbaDarkLink_WinScene(int k);

void GbaDarkLink_Draw(int k);
void GbaDarkLink_ShowColours(int k);
void GbaDarkLink_ForgetRoomColours(void);
void GbaDarkLink_GiveRoomColoursBack(void);
void GbaDarkLink_ShowSwordColours(void);
void GbaDarkLink_HideSwordColours(void);
/** Every colour on screen, `strength` sixteenths of the way to white. */
void GbaDarkLink_Whiten(uint8 strength);
void GbaDarkLink_DrawScene(int k);
/** One of the four swords, with its top left at a place of the room and `z` pixels below it. */
void GbaDarkLink_DrawSword(int k, int sword, DlPoint at, int z);
void GbaDarkLink_SwordSparkle(DlPoint at, int z);
void GbaDarkLink_LoadSwordTiles(void);
/** The frames a scene has run, counted in two of the sprite's bytes. */
int GbaDarkLink_SceneFrames(int k);
void GbaDarkLink_CountSceneFrame(int k);
int GbaDarkLink_LongerSide(DlPoint from, DlPoint to);
/** The place `moved` pixels along the longer side of the way between two places. */
DlPoint GbaDarkLink_FlyPoint(DlPoint from, DlPoint to, int moved);
DlPoint GbaDarkLink_PlayerPoint(void);
/** Where a sword of the first scene is. False once it has left the room. */
bool GbaDarkLink_IntroSword(int k, int sword, DlPoint *at, int *z);

#endif  // ZELDA3_GBA_DARK_LINK_INTERNAL_H_
