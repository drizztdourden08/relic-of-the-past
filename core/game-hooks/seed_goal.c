/* @layer core-game-hooks @kind native */
// The goal of a seed: a list of conditions, of which all or some have to be met.
//
// Off, or without a list, Ganon's fall is the end as it always was. With a list this file counts what the
// save already knows (pendants, crystals, the event ledger, the pedestal's own bit) plus one byte of pieces.
//
// Ganon belongs to the list or not. He can only be hurt when his fall meets the goal, so the walk up to
// the Triforce is never open too early. Any other end starts the Triforce room at the next calm moment:
// at once, or after a talk with the sage. The credits record that the game was completed; after that the
// goal stays quiet and the file can be played on.
//
// Gate: the shared one of the seed's tables.
#include "game_hooks_internal.h"
#include "events/event_ids.h"
#include "minigames/seed_tables.h"
#include "save_bytes.h"
#include "seed_goal.h"
#include "session_marks.h"
#include "src/dungeon.h"
#include "src/sprite.h"

enum {
  kGoal_Pieces = 1 << 0,
  kGoal_Crystals = 1 << 1,
  kGoal_Pendants = 1 << 2,
  kGoal_Bosses = 1 << 3,
  kGoal_Pedestal = 1 << 4,
  kGoal_Ganon = 1 << 5,
  kGoal_Counted = kGoal_Pieces | kGoal_Crystals | kGoal_Pendants | kGoal_Bosses,
  kPedestalClaimed = 0x40,
  kEveryCrystal = 0x7f,
  kEveryPendant = 7,
  kGanonRoom = 0,
  kCalmFrames = 40,
  kMostPieces = 99,
  kHoldUpReceipt = 0x22,
  kAncillaCount = 10,
  kTalkStarted = 0x100,
  kFlag_AtSage = 1,
  kFlag_Counted = 2,
  kLink_Ground = 0,
  kLink_Swims = 4,
  kLink_IsBunny = 23,
};

static struct {
  bool armed;
  uint8 wanted;       // the conditions of the list
  uint8 needs;        // how many of them
  uint8 pieces;
  uint8 crystals;
  uint8 pendants;
  uint8 bosses;
  uint16 boss_palaces;  // one bit for each palace whose boss counts
  bool at_sage;
  bool counted;  // the host shows how far it is
  int16 sage_line;
} g_goal;

static SESSION_MARK uint8 g_calm;
static SESSION_MARK bool g_handed_in;

#define srm_goal_pieces (*(uint8 *)(g_ram + SRM_GOAL_PIECES))

static bool Active(void) {
  return g_goal.armed && (enhanced_features4 & kSeedTables_Gate) != 0;
}

EMSCRIPTEN_KEEPALIVE
void WasmClearSeedGoal(void) {
  memset(&g_goal, 0, sizeof(g_goal));
}

EMSCRIPTEN_KEEPALIVE
void WasmSetSeedGoal(int wanted, int needs, int pieces, int crystals, int pendants, int bosses, int boss_palaces,
                     int flags, int sage_line) {
  g_goal.armed = true;
  g_goal.wanted = (uint8)wanted;
  g_goal.needs = (uint8)needs;
  g_goal.pieces = (uint8)pieces;
  g_goal.crystals = (uint8)crystals;
  g_goal.pendants = (uint8)pendants;
  g_goal.bosses = (uint8)bosses;
  g_goal.boss_palaces = (uint16)boss_palaces;
  g_goal.at_sage = (flags & kFlag_AtSage) != 0;
  g_goal.counted = (flags & kFlag_Counted) != 0;
  g_goal.sage_line = (int16)sage_line;
}

static int Bits(uint32 v) {
  int n = 0;
  for (; v; v &= v - 1) n++;
  return n;
}

static int BossesBeaten(void) {
  int n = 0;
  for (int palace = 0; palace < 16; palace++)
    if ((g_goal.boss_palaces >> palace) & 1) n += GameHook_HasEvent((EventId)(kEvent_BossKilled_Sewers + palace));
  return n;
}

static uint8 Met(void) {
  uint8 met = 0;
  if (srm_goal_pieces >= g_goal.pieces) met |= kGoal_Pieces;
  if (Bits(link_has_crystals & kEveryCrystal) >= g_goal.crystals) met |= kGoal_Crystals;
  if (Bits(link_which_pendants & kEveryPendant) >= g_goal.pendants) met |= kGoal_Pendants;
  if (BossesBeaten() >= g_goal.bosses) met |= kGoal_Bosses;
  if (savegame_has_master_sword_flags & kPedestalClaimed) met |= kGoal_Pedestal;
  if (GameHook_HasEvent(kEvent_GanonBeaten)) met |= kGoal_Ganon;
  return met & g_goal.wanted;
}

static bool Reached(void) {
  return Bits(Met()) >= g_goal.needs;
}

bool SeedGoal_GanonMayFall(bool open) {
  if (!Active()) return open;
  return open && (g_goal.wanted & kGoal_Ganon) && Bits(Met() & ~kGoal_Ganon) + 1 >= g_goal.needs;
}

bool SeedGoal_IsPieceId(uint8 item) {
  return item == TRIFORCE_PIECE_ID && Active();
}

bool SeedGoal_IsPieceRequested(uint8 item) {
  return item == TRIFORCE_PIECE_ID && (g_wanted_gate_words[4] & kSeedTables_Gate) != 0;
}

void SeedGoal_AddPiece(void) {
  if (srm_goal_pieces < kMostPieces) srm_goal_pieces++;
}

// What the counter shows: the pieces when they are asked for, the one other thing when it stands alone
// (Ganon aside), and the number of conditions met in any other list.
static void FillCounter(uint8 *out) {
  uint8 listed = g_goal.wanted & ~kGoal_Ganon;
  if (listed & kGoal_Pieces) {
    out[0] = srm_goal_pieces, out[1] = g_goal.pieces;
  } else if (listed == kGoal_Crystals) {
    out[0] = (uint8)Bits(link_has_crystals & kEveryCrystal), out[1] = g_goal.crystals;
  } else if (listed == kGoal_Pendants) {
    out[0] = (uint8)Bits(link_which_pendants & kEveryPendant), out[1] = g_goal.pendants;
  } else if (listed == kGoal_Bosses) {
    out[0] = (uint8)BossesBeaten(), out[1] = g_goal.bosses;
  } else {
    out[0] = (uint8)Bits(Met()), out[1] = g_goal.needs;
  }
  if (out[0] > out[1]) out[0] = out[1];
}

void SeedGoal_FillState(uint8 *out) {
  memset(out, 0, kGoalStateSize);
  if (!Active()) return;
  out[0] = srm_goal_pieces;
  out[1] = (uint8)BossesBeaten();
  out[2] = Met();
  if (g_goal.counted && (g_goal.wanted & kGoal_Counted)) FillCounter(out + 3);
}

static bool ItemIsHeldUp(void) {
  for (int k = 0; k < kAncillaCount; k++)
    if (ancilla_type[k] == kHoldUpReceipt) return true;
  return false;
}

static bool StandsFree(void) {
  uint8 state = link_player_handler_state;
  return state == kLink_Ground || state == kLink_Swims || state == kLink_IsBunny;
}

static bool IsCalm(void) {
  bool walks = main_module_index == MODULE_DUNGEON || main_module_index == MODULE_OVERWORLD;
  return walks && submodule_index == 0 && StandsFree() && !flag_is_link_immobilized && link_health_current != 0 && !ItemIsHeldUp();
}

static void StartEnding(void) {
  GameHook_RecordEvent(kEvent_GameCompleted);
  if (player_is_indoors) SaveDungeonKeys();
  main_module_index = MODULE_TRIFORCE_ROOM;
  submodule_index = 0;
  subsubmodule_index = 0;
  printf("[Randomizer] Goal reached, the ending starts\n");
}

// The sage hears of it: his line, and the ending once it is closed.
bool GameHook_GoalAtSage(int k) {
  if (!Active() || !g_goal.at_sage || GameHook_HasEvent(kEvent_GameCompleted) || !Reached()) return false;
  if (Sprite_ShowSolicitedMessage(k, (uint16)g_goal.sage_line) & kTalkStarted) g_handed_in = true;
  return true;
}

void SeedGoal_FrameEnd(void) {
  if (!Active() || GameHook_HasEvent(kEvent_GameCompleted) || !Reached()) {
    g_calm = 0;
    return;
  }
  // Ganon has fallen: the walk up to the Triforce is the game's own.
  if (player_is_indoors && GameHook_RoomInPlay() == kGanonRoom) {
    if (g_goal.wanted & kGoal_Ganon) GameHook_RecordEvent(kEvent_GameCompleted);
    return;
  }
  if (g_goal.at_sage && !g_handed_in) return;
  g_calm = IsCalm() ? (uint8)(g_calm + 1) : 0;
  if (g_calm < kCalmFrames) return;
  g_calm = 0;
  g_handed_in = false;
  StartEnding();
}
