/* @layer core-game-hooks @kind native */
// One hit ends it, from the seed, under the shared gate of the seed's tables.
//
// The host says where: everywhere, only inside dungeons or only while a boss is alive. It can wait for a
// number of seconds of play first. The file keeps the seconds that passed (SRM_ONE_HIT_SECONDS), so
// leaving and coming back does not start the wait again; they are written only while the seed waits.
// A sound tells the moment it begins.
//
// What already hurts nobody still hurts nobody: the hook sees the damage after the mail, the cape and the
// cheats. Death itself is the game's own, with the fairy left out when the seed says so.
#include "game_hooks_internal.h"
#include "enemies/enemy_numbers.h"
#include "minigames/seed_tables.h"
#include "mods/mod_hooks.h"
#include "one_hit.h"
#include "save_bytes.h"
#include "session_marks.h"
#include "src/ancilla.h"

enum { kWhere_Nowhere = 0,
       kWhere_Everywhere = 1,
       kWhere_Dungeons = 2,
       kWhere_Bosses = 3,
       kRule_FairySaves = 1,
       kRule_FallCounts = 2,
       kFramesPerSecond = 60,
       kNoPalace = 0xff,
       kSprites = 16,
       kDyingModule = 18,
       kSound_Begins = 0x2d };

static struct {
  uint8 where;
  uint8 rules;
  uint16 wait;
} g_seed;

static SESSION_MARK uint8 g_frames;
static SESSION_MARK bool g_struck;

#define srm_one_hit_seconds (*(uint16 *)(g_ram + SRM_ONE_HIT_SECONDS))

EMSCRIPTEN_KEEPALIVE
void WasmSetOneHit(int where, int seconds, int rules) {
  g_seed.where = where >= kWhere_Everywhere && where <= kWhere_Bosses ? (uint8)where : kWhere_Nowhere;
  g_seed.wait = (uint16)clampi(seconds, 0, 0xffff);
  g_seed.rules = (uint8)rules;
  g_frames = 0;
  g_struck = false;
}

static bool Set(void) {
  return g_seed.where != kWhere_Nowhere && (enhanced_features4 & kSeedTables_Gate) != 0;
}

static bool Begun(void) {
  return g_seed.wait == 0 || srm_one_hit_seconds >= g_seed.wait;
}

static bool BossIsAlive(void) {
  for (int k = 0; k < kSprites; k++)
    if (sprite_state[k] != 0 && EnemyGroup_Of(k) == kEnemyGroup_Boss) return true;
  return false;
}

static bool CountsHere(void) {
  if (g_seed.where == kWhere_Everywhere) return true;
  if (g_seed.where == kWhere_Dungeons) return player_is_indoors && BYTE(cur_palace_index_x2) != kNoPalace;
  return BossIsAlive();
}

// Whether one hit ends it right here: for a test and for the host.
EMSCRIPTEN_KEEPALIVE
int WasmOneHitCounts(void) {
  return Set() && Begun() && CountsHere();
}

static uint8 AllThatIsLeft(uint8 dmg) {
  if (dmg == 0 || link_health_current == 0 || !WasmOneHitCounts()) return dmg;
  g_struck = true;
  return link_health_current;
}

uint8 GameHook_OneHitDamage(uint8 dmg) {
  return AllThatIsLeft(dmg);
}

uint8 GameHook_OneHitFall(uint8 dmg) {
  dmg = Mods_Fall(dmg);
  return (g_seed.rules & kRule_FallCounts) ? AllThatIsLeft(dmg) : dmg;
}

bool GameHook_OneHitKeepsFairy(void) {
  return g_struck && Set() && !(g_seed.rules & kRule_FairySaves);
}

static bool IsPlayed(void) {
  return main_module_index == MODULE_DUNGEON || main_module_index == MODULE_OVERWORLD;
}

void OneHit_FrameEnd(void) {
  if (g_struck && main_module_index != kDyingModule && link_health_current != 0) g_struck = false;
  if (!Set() || Begun() || !IsPlayed()) return;
  if (++g_frames < kFramesPerSecond) return;
  g_frames = 0;
  srm_one_hit_seconds++;
  if (Begun()) Ancilla_Sfx2_Near(kSound_Begins);
}
