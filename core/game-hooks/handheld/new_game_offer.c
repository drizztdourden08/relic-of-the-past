/* @layer core-game-hooks @kind native */
// A file that has beaten the extra dungeon opens with an offer: go on, or a new game. A new game is made
// only after the app has written a copy of the finished file into the player's list of saves. While it
// writes, the core stands still on this screen. Without the copy nothing changes, and a line says so.
//
// The app also says whether the offer may come at all: never in a seed, a race or a room.
#include "calculation.h"
#include "handheld.h"
#include "saving.h"
#include "start_question.h"

#include "game_hooks_internal.h"
#include "gba_alttp.h"
#include "gba_sword_parts.h"
#include "src/load_gfx.h"
#include "src/messaging.h"
#include "src/select_file.h"

#include <emscripten.h>

enum {
  kRam_Offer = kRam_HandheldEnd - 2,
  kOffer_None = 0,
  kOffer_Asked = 1,
  kOffer_Waits = 2,
  kOffer_NotKept = 3,
  kOffer_Passed = 4,
  kChoice_NewGame = 1,
  kModule_LoadFile = 5,
  kModule_StartMenu = 27,
  kFileBytes = 0x500,
  kMirrorAt = 0xf00,
  kNameBytes = 12,
  kUsedMark = 0x3e5,
  kFileMark = 0x55aa,
  kNewRooms = 0x20c,
  kNewRoomFlags = 0xf000,
  kBlockAt = 0x340,
  kHeartsAt = 0x36c,
  kHeartsAtStart = 0x18,
  kFieldAt = 0x379,
  kFieldAtStart = 0xf8,
  kNotFinished = 0xffff,
};

_Static_assert(kRam_Handheld + kHandheld_Count <= kRam_Offer, "the options reach the byte of the offer");

// What the app has answered: 0 not yet, 1 the copy is written, -1 it is not. |g_asked_app| is false after a
// save state brings the wait back, since that session has asked nobody.
static int g_app_answer;
static bool g_asked_app;

static bool MayOffer(void) {
  return !Calculation_IsRunning() && EM_ASM_INT({ return typeof window != 'undefined' && window.__mayOfferNewGame && window.__mayOfferNewGame() ? 1 : 0; });
}

static void Show(uint8 state, int line) {
  g_ram[kRam_Offer] = state;
  choice_in_multiselect_box = 0;
  StartQuestion_Open(line);
}

bool NewGameOffer_IsAsking(void) {
  return g_ram[kRam_Offer] >= kOffer_Asked && g_ram[kRam_Offer] <= kOffer_NotKept;
}

OfferPage NewGameOffer_Page(void) {
  switch (g_ram[kRam_Offer]) {
    case kOffer_Asked: return kOfferPage_Question;
    case kOffer_Waits: return kOfferPage_Waits;
    case kOffer_NotKept: return kOfferPage_Refused;
    default: return kOfferPage_None;
  }
}

bool NewGameOffer_Asks(void) {
  if (g_ram[kRam_Offer] == kOffer_Passed) {
    g_ram[kRam_Offer] = kOffer_None;
    return false;
  }
  if (!Handheld(kHandheld_NewGameOffer) || SavedPlace_IsAsking() || death_var5 || mosaic_level)
    return false;
  if (!(GbaAlttp_PalaceDoneBits() & kPalaceDone_LastFight) || !DialogueLineExists(kSaveMenuLine_NotKept) || !MayOffer())
    return false;
  Show(kOffer_Asked, kSaveMenuLine_NewGame);
  return true;
}

static void GoOn(uint8 state) {
  g_ram[kRam_Offer] = state;
  choice_in_multiselect_box = 0;
  main_module_index = kModule_LoadFile;
}

// The file as the name screen leaves it (select_file.c, NameFile_DoTheNaming), under the name it had.
static void StartOver(void) {
  int slot = (srm_var1 >> 1) - 1;
  uint8 *file = g_zenv.sram + slot * kFileBytes, name[kNameBytes];
  memcpy(name, file + kSrmOffs_Name, sizeof(name));
  memset(file, 0, kFileBytes);
  GameHook_BankSaveErase(slot);
  memcpy(file + kSrmOffs_Name, name, sizeof(name));
  WORD(file[kUsedMark]) = kFileMark;
  WORD(file[kNewRooms]) = WORD(file[kNewRooms + 2]) = kNewRoomFlags;
  WORD(file[kSrmOffs_DiedCounter]) = kNotFinished;
  file[kHeartsAt] = file[kHeartsAt + 1] = kHeartsAtStart;
  file[kFieldAt] = kFieldAtStart;
  GameHook_InitNewFileCounters(file + kBlockAt);
  Intro_FixCksum(file);
  memcpy(file + kMirrorAt, file, kFileBytes);
  ZeldaWriteSram();
  WORD(g_ram[0]) = slot * kFileBytes;
  CopySaveToWRAM();
}

bool NewGameOffer_Answered(void) {
  uint8 state = g_ram[kRam_Offer];
  if (state == kOffer_NotKept) {
    GoOn(kOffer_Passed);
    return true;
  }
  if (state != kOffer_Asked)
    return false;
  if (choice_in_multiselect_box != kChoice_NewGame) {
    GoOn(kOffer_Passed);
    return true;
  }
  g_ram[kRam_Offer] = kOffer_Waits;
  main_module_index = kModule_StartMenu;  // the text box has already gone back to loading the file
  g_app_answer = 0;
  g_asked_app = true;
  EM_ASM({ if (typeof window !== 'undefined' && window.__onKeepFinishedGame) window.__onKeepFinishedGame(); });
  return true;
}

bool NewGameOffer_Waits(void) {
  if (g_ram[kRam_Offer] != kOffer_Waits)
    return false;
  if (!g_asked_app) {
    GoOn(kOffer_Passed);
  } else if (g_app_answer > 0) {
    g_asked_app = false;
    StartOver();
    g_ram[kRam_Offer] = kOffer_Passed;
  } else if (g_app_answer < 0) {
    g_asked_app = false;
    Show(kOffer_NotKept, kSaveMenuLine_NotKept);
  }
  return true;
}

// The app has written the copy of the finished file, or could not.
EMSCRIPTEN_KEEPALIVE
void WasmAnswerNewGame(int is_kept) {
  g_app_answer = is_kept ? 1 : -1;
}
