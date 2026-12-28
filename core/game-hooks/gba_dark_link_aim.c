/* @layer core-game-hooks @kind native */
#include "gba_dark_link_internal.h"

#include "src/ancilla.h"
#include "src/player.h"

/**
 * What the last boss reads of the player and of the room, and how it turns and aims.
 *
 * The cartridge keeps the arena's points as coordinates of its own room. The room the port
 * hosts the fight in can sit elsewhere in the 512 pixel grid, so a point keeps its place
 * inside the room and takes the room from the sprite.
 */
enum {
  kRoomSpan = 0x200,
  kChargedSwordFrames = 9,
  kPoofAncilla = 0x23,
  kPoofSlots = 4,
  kPoofFrames = 7,
  kPoofDrop = 4,
};

uint16 GbaDarkLink_RoomX(int k, uint16 cartridge_x) {
  return (Sprite_GetX(k) & ~(kRoomSpan - 1)) | (cartridge_x & (kRoomSpan - 1));
}

uint16 GbaDarkLink_RoomY(int k, uint16 cartridge_y) {
  return (Sprite_GetY(k) & ~(kRoomSpan - 1)) | (cartridge_y & (kRoomSpan - 1));
}

uint32 GbaDarkLink_DistanceSquared(int k) {
  int dx = (int16)(link_x_coord - Sprite_GetX(k));
  int dy = (int16)(link_y_coord - Sprite_GetY(k));
  return (uint32)(dx * dx + dy * dy);
}

bool GbaDarkLink_PlayerHoldsCharge(void) {
  return (link_cant_change_direction & 1) && button_b_frames >= kChargedSwordFrames &&
         !sign8(button_b_frames);
}

bool GbaDarkLink_PlayerSpins(void) {
  return link_player_handler_state == kPlayerState_SpinAttacking;
}

bool GbaDarkLink_IsLastPhase(int k) {
  return dl_phase(k) == kDarkLinkLastPhase;
}

void GbaDarkLink_AimAt(int k, uint16 x, uint16 y, uint8 speed) {
  ProjectSpeedRet aim = Sprite_ProjectSpeedTowardsLocation(k, x, y, speed);
  sprite_y_vel[k] = aim.y;
  sprite_x_vel[k] = aim.x;
}

void GbaDarkLink_AimAtPlayer(int k, uint8 speed) {
  GbaDarkLink_AimAt(k, link_x_coord, link_y_coord, speed);
}

// The engine counts a facing as right, left, down, up. The player's own count, which the
// cartridge keeps for the boss, is that number turned around.
void GbaDarkLink_FacePlayer(int k) {
  dl_facing(k) = Sprite_DirectionToFaceLink(k, NULL) ^ 3;
}

void GbaDarkLink_Halt(int k) {
  sprite_x_vel[k] = 0;
  sprite_y_vel[k] = 0;
}

void GbaDarkLink_SetTouchDamage(int k, uint8 damage_class) {
  sprite_bump_damage[k] = (sprite_bump_damage[k] & 0xf0) | damage_class;
}

// The cloud the cape leaves, where the boss stands (the cartridge's routine at 0x08116940).
void GbaDarkLink_Poof(int k) {
  int j = Ancilla_AddAncilla(kPoofAncilla, kPoofSlots);
  if (j < 0)
    return;
  ancilla_item_to_link[j] = 0;
  ancilla_step[j] = 1;
  ancilla_aux_timer[j] = kPoofFrames;
  ancilla_floor[j] = sprite_floor[k];
  Ancilla_SetXY(j, Sprite_GetX(k), Sprite_GetY(k) + kPoofDrop);
}
