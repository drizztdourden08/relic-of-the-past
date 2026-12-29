/* @layer core-game-hooks @kind native */
// One frame of what a shared room's enemies do.
//
// The enemies' code reads the one player the game knows, the camera, the frame counter and the dice, and writes
// into all of them. For two games to get the same answer, everything it reads must be the same in both, and
// nothing it writes may reach the player who only happens to be the one computing. So the turn runs on a copy:
// the whole work RAM is kept, the shared values are lent, each enemy sees the nearest player with the camera
// around him, and afterwards only the enemies' own tables stay.
#include "game_hooks_internal.h"
#include "room_enemies.h"
#include "src/features.h"
#include "src/sprite.h"

enum {
  kRamBytes = 0x20000,
  kNoBlow = 0x80,  // player_oam_y_offset: no weapon is out
  kHalfWidth = 128,
  kHalfHeight = 112,
  kWholeRoom = 600,  // so far beyond the view an enemy is kept alive
  kPlayers = 8,
};

static uint8 s_ram[kRamBytes], s_table[kRoomEnemies_Bytes];

static int Distance(int k, const RoomPlayer *player) {
  int dx = (int16)(player->x - Sprite_GetX(k)), dy = (int16)(player->y - Sprite_GetY(k));
  return (dx < 0 ? -dx : dx) + (dy < 0 ? -dy : dy);
}

static const RoomPlayer *Nearest(int k, const RoomPlayer *players, int count) {
  const RoomPlayer *best = NULL;
  for (int i = 0; i < count; i++) {
    if (!(players[i].flags & kRoomPlayer_Here)) continue;
    if (best == NULL || Distance(k, &players[i]) < Distance(k, best)) best = &players[i];
  }
  return best;
}

static void Lend(const RoomPlayer *player) {
  link_x_coord = player->x;
  link_y_coord = player->y;
  link_z_coord = player->z;
  link_is_on_lower_level = player->floor;
  link_direction_facing = player->facing;
  link_cape_mode = (player->flags & kRoomPlayer_Caped) != 0;
  BG2HOFS_copy2 = player->x - kHalfWidth;
  BG2VOFS_copy2 = player->y - kHalfHeight;
}

// What is left of the computing game's own player and view: nothing he does counts here.
static void Disarm(uint32 frame) {
  frame_counter = (uint8)frame;
  submodule_index = 0;
  flag_unk1 = 0;
  player_oam_y_offset = kNoBlow;
  link_disable_sprite_damage = 1;
  link_position_mode = 0;
  link_incapacitated_timer = 0;
  link_auxiliary_state = 0;
  sprite_alert_flag = 0;
  enhanced_features0 &= ~kFeatures0_PauseOffscreenAI;
  enhanced_features2 &= ~kFeatures2_WidescreenIdleAI;
}

// Runs one turn with |count| players of eight bytes each, on the shared frame number |frame|. 1 when it ran.
EMSCRIPTEN_KEEPALIVE
int WasmRoomEnemiesTurn(const RoomPlayer *players, int count, uint32 frame) {
  if (!RoomEnemies_Open() || players == NULL || count <= 0 || count > kPlayers) return 0;
  uint16 wide = g_oam_wide_budget, tall = g_oam_tall_budget;
  memcpy(s_ram, g_ram, kRamBytes);
  g_oam_wide_budget = g_oam_tall_budget = kWholeRoom;
  Disarm(frame);
  for (int k = kRoomEnemies_Slots - 1; k >= 0; k--) {
    const RoomPlayer *player = Nearest(k, players, count);
    if (player == NULL) break;
    Lend(player);
    Oam_ResetRegionBases();
    cur_object_index = (uint8)k;
    Sprite_ExecuteSingle(k);
  }
  RoomEnemies_Pack(s_table);
  g_oam_wide_budget = wide, g_oam_tall_budget = tall;
  memcpy(g_ram, s_ram, kRamBytes);
  RoomEnemies_Unpack(s_table);
  return 1;
}
