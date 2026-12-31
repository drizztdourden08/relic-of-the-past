/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"
#include "companions.h"
#include "gba_alttp.h"
#include "seed_goal.h"
#include "start_items.h"
#include "map_memory.h"
#include "mods/mod_hooks.h"
#include "minigames/archery_count.h"
#include "one_hit.h"
#include "room_change_end.h"
#include "run_clock.h"
#include "shared_progress.h"
#include "sprite_art_slots.h"
#include "traps/seed_traps.h"
#include "session_marks.h"

// ─── Transition Settled Events ───
//
// Publishes the one frame the game itself considers a transition finished: the frame
// main_module_index enters a gameplay module (7 = dungeon, 9 = overworld), or the frame
// submodule_index returns to 0 inside one. That covers every room transition, door
// animation, shutter close, stair climb and scroll by construction, since the module's own
// dispatch loop treats submodule 0 as "player has control" (Dungeon_HandleRoomTags and
// friends only run then). Classification of which kind of transition this was happens in
// JS (packages/game-core/src/events/classify-transition.ts), not here; this file only detects
// the edge and reports raw numbers.

static bool IsGameplayModule(uint8 m) { return m == 7 || m == 9; }

static uint8 s_prev_module = 0xFF;
static SESSION_MARK uint8 s_prev_submodule = 0;

void GameHook_ModuleFrameEnd(void) {
  // Every frame, after logic and before the draw: hold pinned camera bounds for the rooms
  // whose baked side columns are padding. No-op everywhere else.
  GbaAlttp_SettleExtraDungeon();
  GbaAlttp_RescueFromOutside();
  GbaAlttp_PinCameraBounds();
  JaGraphics_FrameEnd();
  // The host's own file select (file_select_host.c).
  FileSelectHost_FrameEnd();
  // A set's extra HUD tiles while the item menu is open (kLangGfx_Pause, language_screens_hud_extra.c).
  LanguageScreens_HudExtraTilesFrameEnd();
  // The Four Sword's panel in the item menu inside the extra dungeon (gba_menu_parts.c).
  GbaAlttp_MenuPartsFrameEnd();
  // The riddle quest's basket in the same menu's equipment box (gba_basket_panel.c).
  GbaAlttp_BasketFrameEnd();
  CutQuarterMagic_FrameEnd();
  CutSoldierHelmet_FrameEnd();
  // A dungeon that asks for no medallion in this seed stands open (medallion_gates.c).
  MedallionGates_FrameEnd();
  MovedEntrances_FrameEnd();
  EnemyWayOut_FrameEnd();
  // The items a seed lets a new file begin with (start_items.c).
  StartItems_FrameEnd();
  DungeonItem_FrameEnd();
  // What wins the seed (seed_goal.c).
  SeedGoal_FrameEnd();
  // The seconds before one hit ends it (one_hit.c).
  OneHit_FrameEnd();
  // This hook runs after a module has finished building its frame and before the frame is
  // rasterised, so anything that needs to EDIT what the module produced belongs here and not at a
  // call-site of its own. The host menu's player-sprite blank is one such tenant; it resolves its
  // own gate and is a no-op on every frame the menu is not up.
  HostMenu_HidePlayerOam();
  // What a partner did in this room, and the story stage that waits for the player to leave.
  GameHook_SharedProgressFrameEnd();
  // The gear the host menu may offer again after it is taken off; it resolves the same gate.
  HostMenu_RecordOwnedGear();
  // Retires the room's hand spawners once a hand is defeated; a no-op while its gate bit is clear.
  WallmasterGate_FrameEnd();
  FlyingTiles_FrameEnd();
  // Where the player has been, for a seed whose bird only returns there (flight/flight_rules.c).
  Flight_Remember();

  const uint8 mod = main_module_index;
  const uint8 sub = submodule_index;
  const uint8 prev_module = s_prev_module;
  const uint8 prev_submodule = s_prev_submodule;
  // Track every frame regardless of the gate below, so the first frame after dev tools gets turned
  // back on compares against last frame's module/submodule instead of whatever was current the last
  // time the gate happened to be open. Without that, the comparison can span an arbitrary gap and emit
  // a spurious "entered" event for a transition that never actually happened.
  s_prev_module = mod;
  s_prev_submodule = sub;

  // A change of room that no longer ends by itself (room_change_end.c), and what a way back to the title or
  // the load of a file leaves unfinished (session_marks.c).
  RoomChangeEnd_FrameEnd();
  SessionMarks_FrameEnd(mod, prev_module);
  // Those who follow the player in a seed and wait outside a door (companions.c).
  Companions_FrameEnd(prev_module);

  // Close the frame for the dialog presence latch: a message is up when the engine ran during it.
  DialogPresence_FrameEnd();
  DialogSuppress_GameOverFrameEnd();
  DialogShowNative_FrameEnd();

  // Pure C-side repair under its own gate (kFeatures3_ReceiptMessages), which runs even
  // when developer tools are off, ahead of the host-call gate below.
  GameHook_ReceiptPoseGfxGuard();
  // A held up part of the Four Sword and the colours of its altar (gba_sword_receipt.c). Idle
  // unless a part was taken or received, which needs the extra dungeon's gate.
  GbaAlttp_SwordFrameEnd();
  // The coloured gem over a wide rupee receipt's hold-up (kFeatures3_ColoredRupees), ahead
  // of the capacity icon repair so a wallet upgrade presenting as the 50 keeps its icon.
  GameHook_RupeeGemHoldUpFrameEnd();
  // Same discipline for the capacity upgrade icon (kFeatures3_CapacityProfile).
  GameHook_UpgradeIconFrameEnd();
  // And for the capacity pickup bonus (kFeatures5_CapacityBonus): an arm whose receipt is
  // gone is dropped here.
  GameHook_UpgradeBonusFrameEnd();
  // And for a foreign item's empty payout (kFeatures5_ApOnline).
  GameHook_ForeignItemFrameEnd();
  // And for that item's game icon over the hold-up (kFeatures5_ApOnline).
  GameHook_ForeignIconFrameEnd();
  // A trap that waits, runs or is held up (traps/seed_traps.c).
  SeedTraps_FrameEnd();
  // The archery host remembers what Link owns now, in a randomizer session (minigames/archery_count.c).
  ArcheryCount_FrameEnd();
  // And for the quiver's picture under the retro bow (kFeatures3_RetroBow).
  GameHook_QuiverIconFrameEnd();
  // The glint over the held-up item (kFeatures3_ItemSheen), after every other repaint of
  // the decode slot above, so the sweep is the last write before the NMI upload.
  GameHook_ItemSheenHoldUpFrameEnd();
  // The module has finished drawing and the NMI upload has not run yet: the one point at
  // which each substituted sprite's own tiles can be written (sprite_art_slots.c). A no-op
  // on every frame no gated seam claimed a block, which is every frame with them off.
  GameHook_SpriteArtFrameEnd();
  // A frame in which no cast member of a sprite pack drew drops the old tags (sprite_replace.c).
  GameHook_ReplaceFrameEnd();
  // The run clock (run_clock.c), under the host's own switch: reads only, and ahead of the
  // watcher below so an event of a file's first frame already has a file to belong to.
  RunClock_FrameEnd();
  // The event ledger's watcher (events/event_watch.c), under its own gate
  // (kFeatures5_EventLedger): edges on the game's own bytes, no host call.
  GameHook_EventWatchFrameEnd();
  // The pyramid hole modes (story_events.c), under their own word-5 field.
  GameHook_StoryGatesFrameEnd();
  // What the player has been shown so far, for the host's maps (map_memory.c), under its own gate.
  MapMemory_FrameEnd();
  // The rules of the mods, last, so they see what the frame made (mods/mod_hooks.c).
  Mods_FrameEnd();

  // Off by default: makes zero host-calls, same contract as haptics.
  if (!(enhanced_features0 & kFeatures0_DeveloperTools))
    return;

  // Per-frame record of what the player draw resolved to this frame (pose ring, its own export).
  GameHook_CapturePoseFrame();

  const bool entered = IsGameplayModule(mod) && !IsGameplayModule(prev_module);
  const bool settled = IsGameplayModule(mod) && prev_submodule != 0 && sub == 0;

  if (entered || settled) {
    EM_ASM({
      if (typeof window !== 'undefined' && window.__onTransitionSettled) {
        window.__onTransitionSettled($0, $1, $2, $3, $4);
      } }, mod, entered ? 0 : prev_submodule, player_is_indoors ? 1 : 0, dungeon_room_index, overworld_screen_index);
  }
}
