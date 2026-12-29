/* @layer core-game-hooks @kind native */
// What a game does with a shared room's enemies in its own frame: draw them, and try this player's blows and
// their touch. Touch hurts this player at once, in his own game. A blow changes nothing here: the changes it
// makes to an enemy are read off, taken back and reported.
#include "game_hooks_internal.h"
#include "room_enemies.h"
#include "src/sprite.h"

enum {
  kProbe = 0x41,  // a soldier's sight is an invisible sprite of the soldier's kind
  kActive = 9,
  kFields = 6,
  kMaxHits = 8,
  kSlotAt = 0,
  kTypeAt = 1,
  kFieldsAt = 2,
  kTouchedAt = 8,
  kStruckAt = 9,
  kAngry = 3,  // sprite_ai_state of a soldier who has seen the player
  kFlash = 0x80,
  kBlowFrames = 29,
  kParryFrames = 12,
};

static bool s_draws_only;
static uint8 s_table[kRoomEnemies_Bytes], s_hits[1 + kMaxHits * kRoomEnemies_HitBytes], s_wait[kRoomEnemies_Slots];
static bool s_blow[kRoomEnemies_Slots];

// What a blow does to an enemy, all of it.
static uint8 *Field(int k, int i) {
  uint8 *const fields[kFields] = {sprite_give_damage, sprite_hit_timer, sprite_F, sprite_x_recoil, sprite_y_recoil, sprite_unk1};
  return &fields[i][k];
}

bool GameHook_EnemyDrawsOnly(void) { return s_draws_only; }

void RoomEnemies_ForgetHits(void) {
  s_hits[0] = 0;
  memset(s_wait, 0, sizeof(s_wait));
}

static bool IsProbe(int k) { return sprite_type[k] == kProbe && sprite_C[k] != 0; }

static bool Parries(uint8 type) { return (type >= 0x41 && type <= 0x43) || (type >= 0x45 && type <= 0x49) || type == 0x6a; }

static void Draw(int k) {
  if (sprite_state[k] == 0 || IsProbe(k)) return;
  if (s_wait[k] && s_blow[k]) sprite_hit_timer[k] = s_wait[k] | kFlash;  // the blow shows before its answer comes
  s_draws_only = true;
  Sprite_ExecuteSingle(k);
  s_draws_only = false;
}

static void Report(int k, bool touched, bool struck) {
  uint8 *hit = &s_hits[1 + s_hits[0] * kRoomEnemies_HitBytes];
  if (s_hits[0] == kMaxHits) return;
  s_hits[0]++;
  hit[kSlotAt] = (uint8)k;
  hit[kTypeAt] = sprite_type[k];
  for (int i = 0; i < kFields; i++) hit[kFieldsAt + i] = *Field(k, i);
  hit[kTouchedAt] = touched;
  hit[kStruckAt] = struck;
}

static void Meet(int k) {
  if (s_wait[k]) s_wait[k]--;
  if (sprite_state[k] != kActive || IsProbe(k) || s_wait[k]) return;
  uint8 before[kFields];
  for (int i = 0; i < kFields; i++) before[i] = *Field(k, i);
  bool touched = false;
  Sprite_Get16BitCoords(k);
  if (Parries(sprite_type[k])) {
    Guard_ParrySwordAttacks(k);
    touched = Sprite_CheckDamageToLink(k);
  } else {
    touched = Sprite_CheckDamageToAndFromLink(k);
  }
  bool changed = false;
  for (int i = 0; i < kFields; i++) changed |= *Field(k, i) != before[i];
  if (!changed && !touched) return;
  s_blow[k] = sprite_give_damage[k] != before[0];
  s_wait[k] = s_blow[k] ? kBlowFrames : kParryFrames;
  Report(k, touched, changed);
}

bool GameHook_RoomEnemies(void) {
  if (!RoomEnemies_Open()) return false;
  RoomEnemies_Pack(s_table);
  for (int k = kRoomEnemies_Slots - 1; k >= 0; k--) {
    cur_object_index = (uint8)k;
    Draw(k);
    RoomEnemies_Unpack(s_table);
    if (submodule_index == 0) Meet(k);
    RoomEnemies_Unpack(s_table);
  }
  return true;
}

// This player's blows since the last call: a count, then ten bytes each.
EMSCRIPTEN_KEEPALIVE
int WasmRoomEnemiesHits(void) {
  static uint8 out[sizeof(s_hits)];
  if (!RoomEnemies_Open()) return 0;
  memcpy(out, s_hits, sizeof(out));
  s_hits[0] = 0;
  return (int)(uintptr_t)out;
}

// Applies a blow, a player's own or a partner's. 1 when it counts, 0 when that enemy is gone, is another one by
// now or was hit a moment ago.
EMSCRIPTEN_KEEPALIVE
int WasmRoomEnemiesHit(const uint8 *hit, int size) {
  if (!RoomEnemies_Open() || hit == NULL || size != kRoomEnemies_HitBytes || hit[kSlotAt] >= kRoomEnemies_Slots) return 0;
  int k = hit[kSlotAt];
  if (sprite_type[k] != hit[kTypeAt] || sprite_state[k] != kActive || (sprite_hit_timer[k] & kFlash)) return 0;
  if (hit[kTouchedAt] && sprite_ai_state[k] < kAngry && Parries(sprite_type[k])) {
    sprite_ai_state[k] = kAngry;
    sprite_delay_main[k] = 0x20;
    sprite_subtype[k] = 0;
  }
  for (int i = 0; hit[kStruckAt] && i < kFields; i++) *Field(k, i) = hit[kFieldsAt + i];
  return 1;
}
