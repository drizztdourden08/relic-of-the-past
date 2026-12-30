/* @layer core-game-hooks @kind native */
// Those who follow Link in a seed.
//
// The game lets most of them through no door of a palace, nor of a cave with a second way out. There the way
// on is always a short walk. With moved doors it can lead through any place, and nothing in the game sends a
// companion away: Link could stand outside for good. So in a seed the door opens, the companion stays outside,
// and he is with Link again wherever Link is next outdoors: by a door, a fall, the mirror, a flight, after a
// death or a quit. Who waits is kept in the file (SRM_COMPANIONS_WAIT).
//
// The princess and the girl from the hideout go in as they always did. The big bomb waits too, for the way from its
// shop to the pyramid can lead through any place as well. What the player set down himself stays where it lies.
//
// Some follow in one world only. The old man and the locksmith join him again in the Light World, the monkey in
// the Dark World, and the smith has the shape of the world the place belongs to.
//
// Outside a seed every answer is the vendored one and nothing is written.
#include "companions.h"
#include "game_hooks_internal.h"
#include "minigames/seed_tables.h"
#include "moved_entrances.h"
#include "save_bytes.h"
#include "session_marks.h"
#include "src/load_gfx.h"
#include "src/overworld.h"
#include "src/player.h"
#include "src/tagalong.h"

enum {
  kOldMan = 4,
  kFrog = 7,
  kSmith = 8,
  kLocksmith = 9,
  kMonkey = 10,
  kChest = 12,
  kBigBomb = 13,
  kNobody = 0,
  kNoPlace = -1,
};

enum {
  kModule_LoadFile = 5,
  kModule_SpotlightClose = 15,
  kModule_Fall = 17,
  kModule_ChooseStart = 27,
  kSmithIsHome = 0x20,
  kChestIsOpen = 0x10,
  kMonkeyArea = 0x5e,
  kMonkeyDone = 0x20,
  kBombAtRest = 0xfe,
  kStart_OldManCave = 5,
};

enum { kAnyWorld,
       kLightOnly,
       kDarkOnly };

// The place in the list is the bit in the file, and the first of those who wait joins first.
static const uint8 kWho[] = {kBigBomb, kOldMan, kSmith, kLocksmith, kMonkey, kChest};
static const uint8 kWorldOf[] = {kAnyWorld, kLightOnly, kAnyWorld, kLightOnly, kDarkOnly, kAnyWorld};

#define companions_wait (*(uint8 *)(g_ram + SRM_COMPANIONS_WAIT))

static SESSION_MARK uint8 g_with;  // who followed at the end of the last frame

static int PlaceOf(uint8 who) {
  if (who == kFrog) who = kSmith;
  for (int i = 0; i < (int)countof(kWho); i++)
    if (kWho[i] == who) return i;
  return kNoPlace;
}

static bool CanWait(uint8 who) {
  return SeedRuns() && PlaceOf(who) != kNoPlace;
}

bool GameHook_CompanyLetsIn(bool vendored) {
  return vendored || CanWait(follower_indicator);
}

// The big bomb counts its seconds where the digging game counts its own, so with one the answer stays no.
bool GameHook_CompanyLooksOn(bool vendored) {
  return vendored || (follower_indicator != kBigBomb && CanWait(follower_indicator));
}

static void Wait(uint8 who) {
  companions_wait |= 1 << PlaceOf(who);
}

// Another one can take the place of the one who follows, such as the big bomb Link buys. The first then waits
// until the second is gone.
static void NoteWhoFollows(void) {
  uint8 now = follower_indicator;
  int place = PlaceOf(now);
  if (now != kNobody && PlaceOf(g_with) != kNoPlace && PlaceOf(g_with) != place) Wait(g_with);
  if (place != kNoPlace) companions_wait &= ~(1 << place);
  g_with = now;
}

static void ForgetTheServed(void) {
  if (sram_progress_indicator_3 & kSmithIsHome) companions_wait &= ~(1 << PlaceOf(kSmith));
  if (sram_progress_indicator_3 & kChestIsOpen) companions_wait &= ~(1 << PlaceOf(kChest));
  if (save_ow_event_info[kMonkeyArea] & kMonkeyDone) companions_wait &= ~(1 << PlaceOf(kMonkey));
}

// A quit with the old man in tow begins at his cave again, which is the game's own way to try once more. Only a
// door or a fall leaves him outside.
static bool BeginsAnewWithHim(uint8 module_before) {
  return follower_indicator == kOldMan && which_starting_point == kStart_OldManCave
      && module_before != kModule_SpotlightClose && module_before != kModule_Fall;
}

// A door and a fall show the load of the place one frame ahead. A quit, a death and a file read from the choice of
// files run it within their own frame, so there he is told apart after it.
static bool ComesInside(uint8 module_before) {
  bool from_file = module_before == kModule_LoadFile || module_before == kModule_ChooseStart;
  return main_module_index == MODULE_PRE_DUNGEON || (from_file && player_is_indoors && main_module_index != module_before);
}

static void StayOutside(uint8 module_before) {
  if (!CanWait(follower_indicator) || follower_dropped || BeginsAnewWithHim(module_before)) return;
  // The rule counts from 0, as Overworld_UseEntrance does.
  if (CanEnterWithTagalong(which_entrance - 1)) return;
  Wait(follower_indicator);
  follower_indicator = g_with = kNobody;
  link_speed_setting = 0;
}

static uint8 ShapeOf(uint8 who) {
  if (who != kSmith && who != kFrog) return who;
  return GameHook_WorldOfPlace(savegame_is_darkworld) ? kFrog : kSmith;
}

static bool IsHisWorld(int place) {
  return kWorldOf[place] == kAnyWorld || (kWorldOf[place] == kDarkOnly) == (savegame_is_darkworld != 0);
}

static void Join(uint8 who) {
  follower_indicator = g_with = who;
  follower_dropped = tagalong_var5 = 0;
  if (who == kBigBomb) {
    super_bomb_indicator_unk2 = kBombAtRest;
    super_bomb_indicator_unk1 = 0;
  }
  LoadFollowerGraphics();
  Follower_Initialize();
}

static void JoinTheNext(void) {
  for (int i = 0; i < (int)countof(kWho); i++) {
    if (!(companions_wait & 1 << i) || !IsHisWorld(i)) continue;
    companions_wait &= ~(1 << i);
    Join(ShapeOf(kWho[i]));
    return;
  }
}

static bool PlaysOutdoors(void) {
  return !player_is_indoors && (main_module_index == MODULE_OVERWORLD || main_module_index == MODULE_OVERWORLD_SPECIAL_AREA)
      && submodule_index == 0 && !flag_is_link_immobilized && link_player_handler_state == kPlayerState_Ground;
}

// Behind a moved door the smithy can stand in the other world, and the smiths know him only as a man.
static bool PlaysIndoors(void) {
  return player_is_indoors && main_module_index == MODULE_DUNGEON && submodule_index == 0 && !flag_is_link_immobilized;
}

static void TakeHisShape(void) {
  uint8 shape = ShapeOf(follower_indicator);
  if (shape != follower_indicator) Join(shape);
}

// Before an area loads its people, or the frog and the chest would stand there a second time.
static bool LoadsOutdoors(void) {
  return main_module_index == MODULE_PRE_OVERWORLD;
}

void Companions_FrameEnd(uint8 module_before) {
  if (!SeedRuns()) return;
  NoteWhoFollows();
  ForgetTheServed();
  if (ComesInside(module_before)) StayOutside(module_before);
  if (PlaysOutdoors() || PlaysIndoors()) TakeHisShape();
  if (!LoadsOutdoors() && !PlaysOutdoors()) return;
  if (follower_indicator == kNobody && companions_wait) JoinTheNext();
}
