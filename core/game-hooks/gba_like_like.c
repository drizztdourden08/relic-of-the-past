/* @layer core-game-hooks @kind native */
#include "gba_alttp_internal.h"

#include <string.h>

#include "src/misc.h"
#include "src/player.h"
#include "src/sprite.h"
#include "src/variables.h"

/**
 * The shield eater of the second cartridge's dungeon (cartridge sprite type 0xF8).
 *
 * A port of the cartridge's routine at 0x08113F80 and its four states (table 0x0817D888):
 * it walks along one axis at a time, grabs a player who carries a shield, is shaken off by
 * button presses, and when it is not shaken off in time it takes the shield, runs away and
 * leaves. Killed before it leaves, it drops the shield again: that part is the engine's own
 * death of the host type, which reads the shield level from the subtype.
 *
 * The cartridge draws it from a sheet it keeps in sprite memory the SNES does not have
 * (0x06014000). Here its four tiles go into the first four characters of the second sprite
 * page, which the room's own sheets leave unused, and are written again every frame so a
 * sheet upload cannot wipe them.
 */
enum {
  kLikeLikeType = 0xf8,
  kStateWander = 0,
  kStateHolding = 1,
  kStateFleeing = 2,
  kStateLeaving = 3,
  kSpeedX = 0,
  kSpeedY = 4,
  kTiles = 8,
  kTileBytes = 32,
  kTileCount = 4,
  kFacings = kTiles + kTileCount * kTileBytes,
  kFacingCount = 6,
  kLikeLikeBytes = kFacings + kFacingCount,
  kPlayerStateHeld = 0x1f,
  kSpriteSlots = 16,
  kSecondSpritePage = 0x5000,
  kSecondSpritePageFlag = 0x01,
  kOamPieces = 4,
  kHeldFlag = 0x40,
  kStolenShieldDrop = 4,
  kSoundHolding = 0x24,
  kSoundShieldTaken = 0x5d,
  kSoundFleeing = 0x1a,
  kSoundLeaving = 0x6c,
};

// Two frames. Each is the left half drawn twice, the second time mirrored, as the cartridge's
// draw data at 0x0817D8A0 does with two 8x16 pieces.
static const DrawMultipleData kLikeLikeFrames[2][kOamPieces] = {
  {{0, 0, 0x0000, 0}, {8, 0, 0x4000, 0}, {0, 8, 0x0002, 0}, {8, 8, 0x4002, 0}},
  {{0, 0, 0x0001, 0}, {8, 0, 0x4001, 0}, {0, 8, 0x0003, 0}, {8, 8, 0x4003, 0}},
};

static const uint8 *LikeLikeAsset(void) {
  MemBlk asset = GbaAlttpAsset(kGbaAssetLikeLike);
  return asset.size >= kLikeLikeBytes ? asset.ptr : NULL;
}

static void LikeLike_FreePlayer(void) {
  link_player_handler_state = kPlayerState_Ground;
  link_disable_sprite_damage = 0;
}

static void LikeLike_Release(int k, bool timed_out) {
  if (timed_out && link_shield_type != 0) {
    sprite_ai_state[k] = kStateFleeing;
    sprite_delay_main[k] = 0xff;
    sprite_subtype[k] = link_shield_type;
    sprite_E[k] = kStolenShieldDrop;
    GbaAlttpShieldTaken(link_shield_type);
    link_shield_type = 0;
    GbaAlttp_SpriteSound(k, kSoundShieldTaken);
  } else {
    sprite_ai_state[k] = kStateWander;
    sprite_delay_aux1[k] = 0xbf;
  }
  sprite_flags3[k] &= ~kHeldFlag;
  LikeLike_FreePlayer();
}

// The cartridge's five tests at 0x08113AFC.
static bool LikeLike_CanGrab(int k) {
  return !flag_is_link_immobilized && link_player_handler_state == kPlayerState_Ground &&
         link_shield_type != 0 && sprite_delay_aux1[k] == 0 && link_health_current != 0;
}

static bool LikeLike_AnyHolding(void) {
  for (int k = 0; k < kSpriteSlots; k++) {
    if (sprite_state[k] != 0 && sprite_ai_state[k] == kStateHolding &&
        GbaAlttp_IsHostedSpriteType(k, kLikeLikeType))
      return true;
  }
  return false;
}

// The cartridge's player state 0x1F (handler 0x0809E930, entry 0x1F of the table at
// 0x081680AC): the player stays in place and the pad only turns him, through the facing
// table at 0x081680A6. The engine's handler table ends at 0x1E, so the state is run here.
// A holder that is gone without letting go (removed from the room) would leave the player
// held for good, so the state ends when no shield eater is holding.
bool GbaAlttp_RunHeldPlayerState(void) {
  if (link_player_handler_state != kPlayerStateHeld)
    return false;
  const uint8 *asset = LikeLikeAsset();
  uint8 pad = joypad1H_last & 0xf;
  if (asset == NULL || !LikeLike_AnyHolding())
    LikeLike_FreePlayer();
  else if (pad != 0 && (pad >> 1) < kFacingCount)
    link_direction_facing = asset[kFacings + (pad >> 1)];
  return true;
}

static void LikeLike_Wander(int k, const uint8 *asset) {
  bool can_grab = LikeLike_CanGrab(k);
  if (can_grab &&
      (uint16)(link_x_coord - Sprite_GetX(k) + 12) < 24 &&
      (uint16)(link_y_coord - Sprite_GetY(k) + 12) < 24) {
    sprite_ai_state[k] = kStateHolding;
    sprite_delay_main[k] = 0x7f;
    sprite_flags3[k] |= kHeldFlag;
    link_player_handler_state = kPlayerStateHeld;
    link_disable_sprite_damage = 1;
  } else {
    Sprite_MoveXY(k);
    Sprite_CheckTileCollision(k);
    Sprite_CheckDamageToAndFromLink(k);
    if (sprite_wallcoll[k] != 0 || sprite_delay_main[k] == 0) {
      sprite_delay_main[k] = (GetRandomNumber() & 0x1f) + 0x40;
      PointU8 distance;
      uint8 toward = Sprite_DirectionToFaceLink(k, &distance);
      bool lined_up = (uint8)(distance.x + 0x10) < 0x20 || (uint8)(distance.y + 0x10) < 0x20;
      sprite_D[k] = (can_grab && lined_up) ? toward : (GetRandomNumber() & 3);
      sprite_x_vel[k] = asset[kSpeedX + sprite_D[k]];
      sprite_y_vel[k] = asset[kSpeedY + sprite_D[k]];
    }
  }
  sprite_graphics[k] = (frame_counter >> 4) & 1;
}

static void LikeLike_Hold(int k) {
  Sprite_SetX(k, link_x_coord);
  Sprite_SetY(k, link_y_coord + 8);
  if (sprite_delay_main[k] == 0)
    LikeLike_Release(k, true);
  else if ((filtered_joypad_H & 0xf0) | (filtered_joypad_L & 0xcf))
    sprite_delay_main[k]--;
  sprite_graphics[k] = (((frame_counter + k) >> 2) ^ 1) & 1;
  if (((k ^ frame_counter) & 0x1f) == 0)
    GbaAlttp_SpriteSound(k, kSoundHolding);
}

static void LikeLike_Flee(int k) {
  ProjectSpeedRet toward = Sprite_ProjectSpeedTowardsLink(k, 0x10);
  sprite_y_vel[k] = -toward.y;
  sprite_x_vel[k] = -toward.x;
  /* ROM 0x08113e22 calls 0x080c4948, the blow from the player alone: a fleeing eater never hurts. */
  Sprite_CheckDamageFromLink(k);
  Sprite_MoveXY(k);
  Sprite_CheckTileCollision(k);
  if (sprite_delay_main[k] == 0) {
    sprite_ai_state[k] = kStateLeaving;
    GbaAlttp_SpriteSound(k, kSoundLeaving);
  }
  sprite_graphics[k] = (frame_counter >> 2) & 1;
  if (((k ^ frame_counter) & 0xf) == 0)
    GbaAlttp_SpriteSound(k, kSoundFleeing);
}

static void LikeLike_Leave(int k) {
  Sprite_MoveZ(k);
  if ((uint8)(sprite_z_vel[k] - 0x40) & 0x80)
    sprite_z_vel[k] += 2;
  if (sprite_z[k] > 0xdf)
    sprite_state[k] = 0;
}

void GbaAlttp_LikeLike_Init(int k) {
  sprite_ai_state[k] = kStateWander;
  sprite_E[k] = 0;
  sprite_flags2[k] = (sprite_flags2[k] & 0xe0) | kOamPieces;
}

void GbaAlttp_LikeLike_Main(int k) {
  const uint8 *asset = LikeLikeAsset();
  const uint8 *record = GbaAlttp_HostedSpriteRecord(kLikeLikeType);
  if (asset == NULL || record == NULL) {
    sprite_state[k] = 0;
    return;
  }
  // A recoil ends by loading the host's palette, and the cartridge asks for two pieces where
  // four are drawn here.
  GbaAlttp_KeepHostedSpriteProperties(k, record);
  sprite_flags2[k] = (sprite_flags2[k] & 0xe0) | kOamPieces;
  sprite_oam_flags[k] |= kSecondSpritePageFlag;
  if (sprite_ai_state[k] == kStateLeaving)
    sprite_obj_prio[k] |= 0x30;
  memcpy(&g_zenv.vram[kSecondSpritePage], asset + kTiles, kTileCount * kTileBytes);
  PrepOamCoordsRet info;
  Sprite_DrawMultiple(k, kLikeLikeFrames[sprite_graphics[k] & 1], kOamPieces, &info);
  if (sprite_ai_state[k] == kStateLeaving)
    SpriteDraw_Shadow(k, &info);  // 0x08114098: a shadow stays on the floor while it rises

  if (Sprite_ReturnIfInactive(k))
    return;
  if (sprite_hit_timer[k] != 0 && sprite_ai_state[k] == kStateHolding)
    LikeLike_Release(k, false);
  if (Sprite_ReturnIfRecoiling(k))
    return;
  switch (sprite_ai_state[k]) {
  case kStateWander: LikeLike_Wander(k, asset); break;
  case kStateHolding: LikeLike_Hold(k); break;
  case kStateFleeing: LikeLike_Flee(k); break;
  default: LikeLike_Leave(k); break;
  }
}
