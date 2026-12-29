/* @layer core-game-hooks @kind native */
#include "gba_dark_link_internal.h"

#include "src/dungeon.h"
#include "src/misc.h"

/**
 * The last boss of the second cartridge's dungeon (cartridge sprite type 0xF6): the player's
 * double, which comes four times in a row, green, red, blue and purple.
 *
 * A port of the cartridge's routine at 0x0811374C and its thirteen states (table 0x0817D854).
 * The order of one frame is the cartridge's: draw, the pause test, the watch on the player's
 * charged sword, the state, then, unless a hit is throwing it back, the sword test, the move
 * and the walls.
 *
 * It answers only to three of the sword's damage classes: its record keeps the sixteen of
 * them. Arrows, rods and the rest hurt it in no class, so they pass through it.
 */
enum {
  kRecordHealth = 2,
  kChargeWatchFull = 0x30,
  kOamPieces = 20,
  kIntroTimer = 0x30,
  kRoomBeaten = 0x8000,
};

typedef void DarkLinkState(int k);

static DarkLinkState *const kStates[kDl_StateCount] = {
  GbaDarkLink_Idle,
  GbaDarkLink_Walk,
  GbaDarkLink_Slash,
  GbaDarkLink_SpinDash,
  GbaDarkLink_Leap,
  GbaDarkLink_Hit,
  GbaDarkLink_Charge,
  GbaDarkLink_Arriving,
  GbaDarkLink_Defeat,
  GbaDarkLink_JumpBack,
  GbaDarkLink_ShotSlash,
  GbaDarkLink_Intro,
  GbaDarkLink_Counter,
  GbaDarkLink_WinScene,
};

const uint8 *GbaDarkLink_Tables(void) {
  MemBlk asset = GbaAlttpAsset(kGbaAssetDarkLink);
  return asset.size >= kDlTab_Size ? asset.ptr : NULL;
}

uint8 GbaDarkLink_Byte(int offset) {
  return GbaDarkLink_Tables()[offset];
}

uint16 GbaDarkLink_Word(int offset) {
  const uint8 *tables = GbaDarkLink_Tables();
  return tables[offset] | tables[offset + 1] << 8;
}

// The sword test, with the cartridge's own damage classes in place while it runs.
static void SwordTest(int k) {
  uint8 engine_row[kDlDamageClasses];
  GbaDarkLink_PutOwnDamage(k, engine_row);
  Sprite_CheckDamageToAndFromLink(k);
  GbaDarkLink_PutEngineDamage(k, engine_row);
}

// The engine ends a sprite whose health a hit uses up. This one ends by its own count, so a
// hit never takes its last point.
static void KeepLastHealthPoint(int k) {
  if (sprite_give_damage[k] >= sprite_health[k])
    sprite_give_damage[k] = sprite_health[k] ? sprite_health[k] - 1 : 0;
}

static void Prepare(int k) {
  GbaDarkLink_ForgetRoomColours();
  const uint8 *record = GbaAlttp_HostedSpriteRecord(kDarkLinkType);
  GbaAlttp_KeepHostedSpriteProperties(k, record);
  sprite_flags3[k] = 0;
  sprite_flags2[k] = (sprite_flags2[k] & 0xe0) | (kOamPieces - 1);
  sprite_health[k] = record[kRecordHealth];
  sprite_ignore_projectile[k] = 1;
  dl_facing(k) = kDlFace_Down;
  dl_timer(k) = kIntroTimer;
  dl_frame(k) = 0;
  dl_pose(k) = kDlPose_Walk;
  dl_phase(k) = 0;
  dl_state(k) = kDl_Intro;
  dl_untouchable(k) = 1;
  dl_hidden(k) = 1;
  dl_charge_watch(k) = 0;
  dl_a(k) = dl_b(k) = dl_c(k) = 0;
}

void GbaAlttp_Sprite_F6_Init(int k) {
  if (GbaDarkLink_Tables() == NULL) {
    sprite_state[k] = 0;
    return;
  }
  Prepare(k);
}

// A hit that throws it back cuts short whatever it was doing, and it counts how long the
// player has held the sword charged.
static void WatchPlayer(int k) {
  if (dl_state(k) == kDl_Counter || dl_state(k) == kDl_WinScene)
    return;
  if (sprite_F[k] != 0) {
    dl_state(k) = kDl_Hit;
    sprite_z_vel[k] = 0;
    sprite_z[k] = 0;
    dl_charge_watch(k) = 0;
  }
  if (!GbaDarkLink_PlayerHoldsCharge())
    dl_charge_watch(k) = 0;
  else if (dl_charge_watch(k) < kChargeWatchFull)
    dl_charge_watch(k)++;
}

static void ShakeRoom(int k) {
  if (dl_shake(k) == 0)
    return;
  bg1_y_offset = dl_shake(k) == 1 ? 0 : (dl_shake(k) & 1 ? 1 : -1);
}

/** The room is entered again after the win: the door behind the player opens and nobody comes. */
static bool LeaveBeatenRoom(int k) {
  if (dl_state(k) != kDl_Intro || !(dung_savegame_state_bits & kRoomBeaten))
    return false;
  if (!Sprite_ReturnIfInactive(k)) {
    Dung_TagRoutine_TrapdoorsUp();
    sprite_state[k] = 0;
  }
  return true;
}

void GbaAlttp_Sprite_F6_Main(int k) {
  if (GbaDarkLink_Tables() == NULL || GbaAlttp_HostedSpriteRecord(kDarkLinkType) == NULL) {
    sprite_state[k] = 0;
    return;
  }
  if (LeaveBeatenRoom(k))
    return;
  if (!dl_hidden(k))
    GbaDarkLink_Draw(k);
  GbaDarkLink_DrawScene(k);
  if (Sprite_ReturnIfInactive(k))
    return;
  ShakeRoom(k);
  KeepLastHealthPoint(k);
  WatchPlayer(k);
  kStates[dl_state(k) < kDl_StateCount ? dl_state(k) : kDl_Idle](k);
  if (Sprite_ReturnIfRecoiling(k))
    return;
  if (!dl_untouchable(k)) {
    SwordTest(k);
    KeepLastHealthPoint(k);
  }
  Sprite_MoveXY(k);
  Sprite_MoveZ(k);
  Sprite_CheckTileCollision(k);
}
