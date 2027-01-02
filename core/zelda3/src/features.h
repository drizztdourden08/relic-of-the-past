// This file declares extensions to the base game
#ifndef ZELDA3_FEATURES_H_
#define ZELDA3_FEATURES_H_

#include "types.h"

// Special RAM locations that are unused but I use for compat things.
enum {
  kRam_APUI00 = 0x648,
  kRam_CrystalRotateCounter = 0x649,
  kRam_BugsFixed = 0x64a,
  // How many frames the player stays under while diving. One byte of the same unused block as its
  // neighbours: no symbol for it in variables.h, no reader anywhere in the game code, and it sits in
  // the gap between BugsFixed and the first gate word. Recorded WRAM like the rest, so a save state
  // carries a dive in progress without the snapshot changing size.
  kRam_DiveTimer = 0x64b,
  kRam_Features0 = 0x64c,
  // The behaviour of the first Japanese version (core/game-hooks/original_quirks.h), 0 for the vendored game.
  // One byte of the free gap named below, reconciled each frame through kCheatWramSlots.
  kRam_OriginalQuirks = 0x65b,
  // The switches of the open world a play mode sets (core/game-hooks/open_world.h), 0 for the plain game.
  // One byte of the free gap named below, reconciled each frame through kCheatWramSlots.
  kRam_OpenWorld = 0x65a,
  // The games in the clearing of the flute boy that are on, one bit each (core/game-hooks/grove), 0 for the
  // plain game. One byte of the free gap named below, reconciled each frame through kCheatWramSlots.
  kRam_GroveGames = 0x659,
  // Gates overflow features0 (>32 bits), so they continue in further recorded WRAM words taken from the
  // free 0x659-0x66f gap (msu/hud end at 0x658, next named var is 0x670). Recorded for determinism.
  kRam_Features1 = 0x65c,
  kRam_Features2 = 0x660,
  // Segment 2 — 96 more gate bits filling the tail of the same free gap (0x664-0x66f). Verified unused:
  // no symbol here in variables.h or the disassembly name map (the next named vanilla variable is
  // spotlight_var3 at 0x670), no code reads or writes the range, and it reads back all-zero in every
  // recorded gameplay snapshot even though 0x670 does not. Recorded for determinism like the others.
  kRam_Features3 = 0x664,
  kRam_Features4 = 0x668,
  kRam_Features5 = 0x66c,

  // The options of the handheld version's differences, one byte each (core/game-hooks/handheld). They stand
  // behind the save words of the extra dungeon (0xe200 to 0xe401) in WRAM no symbol of variables.h names,
  // and end before the 3D buffers at 0xe800. Reconciled each frame by Handheld_Sync.
  kRam_Handheld = 0xe420,
  kRam_HandheldEnd = 0xe4a0,

  // The seventh gate word. The gap of the first six is full, so it stands behind the handheld options, in the
  // same span no symbol of variables.h names. Recorded WRAM like the others.
  kRam_Features6 = 0xe4a0,
};

// Every gate bit lives in one of these recorded WRAM words. The count and the address of each index are
// FROZEN: a save state serializes raw WRAM and a replay patches these exact byte offsets, so moving a
// word (or a bit between words) silently invalidates every existing state and replay log.
enum {
  kGateWordCount = 7,
};

enum {
  // Poly rendered uses correct speed
  kBugFix_PolyRenderer = 1,
  kBugFix_AncillaOverwrites = 1,
  kBugFix_Latest = 1,
};

// Enum values for kRam_Features0
enum {
  kFeatures0_ExtendScreen64 = 1,
  kFeatures0_SwitchLR = 2,
  kFeatures0_TurnWhileDashing = 4,
  kFeatures0_MirrorToDarkworld = 8,
  kFeatures0_CollectItemsWithSword = 16,
  kFeatures0_BreakPotsWithSword = 32,
  kFeatures0_DisableLowHealthBeep = 64,
  kFeatures0_SkipIntroOnKeypress = 128,
  kFeatures0_ShowMaxItemsInYellow = 256,
  kFeatures0_MoreActiveBombs = 512,

  // This is set for visual fixes that don't affect game behavior but will affect ram compare.
  kFeatures0_WidescreenVisualFixes = 1024,

  kFeatures0_CarryMoreRupees = 2048,

  kFeatures0_MiscBugFixes = 4096,

  kFeatures0_CancelBirdTravel = 8192,

  kFeatures0_GameChangingBugFixes = 16384,

  kFeatures0_SwitchLRLimit = 32768,

  kFeatures0_DimFlashes = 65536,

  kFeatures0_DisableTelepathy = 131072,

  // Lock the overworld camera to the rendered (wide/tall) view so its edges stop at the area boundary
  // instead of the original 224x256 view — removes the out-of-area black band; Link still walks to the
  // screen edge. Behind a setting because it shifts the camera, which can affect glitch/speedrun timing.
  kFeatures0_CameraLockToViewport = 262144,

  // --- Relic settings contract (W0): opt-in gates so "all off == vanilla". See plans/zelda3-settings-plan.md.
  kFeatures0_PerGroupVolume = 524288,    // independent music/SFX sub-volume; off = stock DSP mix (bit-exact)
  kFeatures0_Haptics = 1048576,          // controller/device vibration events; off = zero GameHook host-calls
  kFeatures0_PauseOffscreenAI = 2097152, // pause sprite AI in the wide/tall extra band; off = stock (sprite would not be loaded off the 256px screen)

  // --- Rendering realignment (plans/settings-registry-map.md): the extended-render dependency tree, each
  //     a real C gate so "all off == vanilla" is enforced in the core, not just by zeroed budgets.
  kFeatures0_ExtendedRendering = 4194304,  // master kill-switch; off => core ignores all extended geometry/behavior (budgets clamp to 0)
  kFeatures0_LinearWorldTilemap = 8388608, // off => BG2 keeps the stock wrapping 512px fetch (no world tilemap)
  kFeatures0_Ultrawide = 16777216,         // off => horizontal budget clamps to the <=19:9 range
  kFeatures0_TallRender = 33554432,        // off => vertical budget clamps to 0 (no taller-than-4:3 view)
  kFeatures0_SmoothTransitions = 67108864, // off => no 2-area transition tilemap (stock wrapped-edge seam)

  // Split out of kFeatures0_SwitchLR (which bundled L/R cycling + these two). Each is its own opt-in now.
  kFeatures0_InventoryReorder = 134217728,  // Y + arrows in the inventory reorders items (off = stock)
  kFeatures0_SecondaryItemSlots = 268435456, // assign separate items to X/L/R buttons (off = Y-only, vanilla)
  // (native-HUD-hide is driven by g_hud_hide_mask / WasmSetHudHidden — not a features0 bit.)

  // Render dialog text instantly and auto-advance message-box waits (mid-message continues, timed
  // pauses, end-of-message dismiss); choice prompts stay interactive. Off = stock text pacing.
  kFeatures0_AutoSkipDialog = 536870912,

  // Master gate for developer-only instrumentation hooks (transition-settled events, and any future
  // dev-only GameHook). Off = zero GameHook host-calls, same contract as kFeatures0_Haptics. Purely
  // observational; never changes gameplay, so it carries no vanilla-parity note.
  kFeatures0_DeveloperTools = 1073741824,

  // A new file's naming screen opens named Link with the strip parked on End
  // (core/game-hooks/file_name_prefill.c). Off: six blank boxes with the strip on A. The last free bit.
  kFeatures0_PrefillFileName = 2147483648u,
};

// The split bug-fix toggles (kFeatures1_* / kFeatures2_*) — generated from the Wave-1b catalog.
#include "features_bugfixes.h"

// Hand-authored features2 bits, allocated DOWNWARD from bit 31. The generated catalog above
// (features_bugfixes.h, from gen-bundle-flags.mjs) owns features2 UPWARD from bit 0, and the generator
// throws if it ever grows past this floor, so the two ranges can never collide.
enum {
  kFeatures2_HandAuthoredFloor  = 1u << 24,
  // Which outdoor screens were walked on and what a room has shown, kept for the maps the host draws
  // (core/game-hooks/map_memory.c). Only writes bytes the game never uses. The bits around it are in
  // ja_graphics.h and language_screens.h.
  kFeatures2_MapMemory          = 1u << 16,
  kFeatures2_WidescreenPlayArea = 1u << 24,
  kFeatures2_WidescreenIdleAI   = 1u << 25,
  // The host draws the title screen itself and the native one is kept off the picture
  // (core/game-hooks/title_override.c). Render-only, but a divergence, so Vanilla Safe strips it.
  kFeatures2_TitleOverride      = 1u << 26,
  // The host-owned pause menu and the host-driven active-item register (core/game-hooks/host_menu.c).
  // Both change what the game computes: one holds the native browse state and rewrites gear, the other
  // drives hud_cur_item and current_item_y. Parity divergences, so Vanilla Safe strips both. They live
  // in this word because features3 has no free bit left.
  kFeatures2_HostMenu           = 1u << 27, // host owns the pause menu; gear writes; 24-item lookup
  kFeatures2_ModernControls     = 1u << 28, // host drives the active item register
  // Press B while swimming to duck under the surface for a moment, as the handheld port allows.
  // While under, sprites cannot touch the player at all: no damage, no recoil, no shove. That is
  // what makes the second cartridge's water room crossable the way it was designed.
  kFeatures2_AllowDiving        = 1u << 29,
  // Letters the dialogue font lacks (every accented Latin letter) are drawn by the host from the
  // font's own letters and written into free slots as a line shows them (core/game-hooks/
  // dialog_letter_bank.c). Down, each one draws its plain fallback letter, so Vanilla Safe strips it.
  kFeatures2_ExtendedLetters    = 1u << 30,
  // The screens that carry words (file select, name grid, pause text, dungeon map labels, ending
  // captions, credits, menu tilemaps, swapped sheets, the tilemap font) read the language's own data
  // instead of the US tables (core/game-hooks/language_screens.c). Off, every one reads the vendored
  // table, so Vanilla Safe strips it.
  kFeatures2_LanguageScreens    = 1u << 31,
};

// Enum values for kRam_Features3 — cheats and other C-side hook divergences. Unlike kFeatures0 (opt-in
// rendering/QoL settings, each independent), every kFeatures3_Cheat* bit here ALSO requires
// kFeatures3_CheatsEnabled — see CheatGate() in core/game-hooks/game_hooks_internal.h, the single helper
// every cheat call site tests instead of re-deriving "cheats are on" itself.
enum {
  kFeatures3_CheatsEnabled         = 1,  // master gate for every kFeatures3_Cheat* bit below
  kFeatures3_CheatIgnoreCollision  = 2,
  kFeatures3_CheatItemGrant        = 4,   // give-item + trigger-check family, incl. WasmCanReceiveItem
  kFeatures3_CheatStats            = 8,   // health/rupees/bombs/arrows/magic/bottles
  kFeatures3_CheatCombat           = 16,  // kill-enemies, damage mult, extra armor
  kFeatures3_VanillaSafe           = 32,  // Vanilla Safe: forces every parity-affecting gate bit off (see
                                           // kGateWordParityMask in zelda_rtl.c's SyncGateWords)

  // Independent hook-divergence gates below — no CheatsEnabled dependency, each stands alone.
  kFeatures3_ItemOverrides         = 64,  // randomizer chest-item substitution table
  kFeatures3_TrackerNotifications  = 128, // __onItemReceived host-call on every item receipt
  kFeatures3_PlayerSpriteOverride  = 256, // custom ZSPR player sheet + private palette bank
  kFeatures3_HudOverride           = 512, // native HUD/pause hiding — see HudOverride_Allowed/Restore

  // Host-data gates. These cover exports that feed a HOST system (tracker, renderer, overlay UI,
  // delivery queue) rather than the game itself. They are not cheats and change nothing the game
  // computes, but each one is still a host feature reading emulated state, so it answers to a switch
  // like everything else instead of being implicitly always-on.
  kFeatures3_TrackerQueries        = 1024, // inventory/flag polling that drives the checks tracker
  kFeatures3_NavigationQueries     = 2048, // room, door, grid, sprite and table reads for navigation
  kFeatures3_RenderQueries         = 4096, // viewport/player-state reads the renderer needs
  kFeatures3_OverlayQueries        = 8192, // overlay-UI mode get/set
  kFeatures3_DeliveryQueries       = 16384, // delivery-queue readiness probe

  // Randomizer receipt surface (core/game-hooks/receipt_grant.c / receipt_messages.c). Independent
  // gates like kFeatures3_ItemOverrides — no CheatsEnabled dependency; both parity divergences, both
  // forced off by Vanilla Safe (kGateWordParityMask, zelda_rtl.c).
  kFeatures3_ReceiptExport         = 32768, // delivery grants run the native receipt flow
  kFeatures3_ReceiptMessages       = 65536, // contextual receipt-message substitution
  kFeatures3_NpcOverrides          = 131072, // randomizer scripted-grant substitution table
  kFeatures3_DropOverrides         = 262144, // randomizer key-drop substitution table
  kFeatures3_StandingOverrides     = 524288, // randomizer standing-overworld-item substitution table
  kFeatures3_ScriptedGrants        = 1048576, // randomizer substitution for scripted grants that never
                                              // cross the receive seam (core/game-hooks/scripted_grants.c)
  kFeatures3_CapacityProfile       = 2097152, // randomizer capacity profile: new-file tiers, tier cap, wallet ladder (core/game-hooks/capacity_profile.c)

  // World-item presentation gates (core/game-hooks/rupee_gem_draw.c, item_sheen.c). Both only change
  // what a substituted world pickup looks like — no save byte, no timing — but both repaint the shared
  // decode slot, so both are parity divergences and Vanilla Safe strips them like any other.
  kFeatures3_ColoredRupees         = 4194304, // coin rewards draw as the plain coloured gem, not the numbered art
  kFeatures3_ItemSheen             = 8388608, // a swept highlight over a drawn world item's opaque pixels

  // Dungeon prize shuffle (core/game-hooks/prize_grants.c). Independent gate like
  // kFeatures3_ItemOverrides. It owns three divergences: the boss room's "prize already
  // taken" test reads a hook-owned save bit as well as the dungeon's own pendant/crystal
  // bit, the rising crystal banks the crystal the SEED assigned instead of the one the
  // room index names, and the seven crystals gain virtual receive ids so a substitution
  // table can name one. Off: all three read exactly the vanilla expression.
  kFeatures3_PrizeShuffle          = 16777216,

  // Shop shelves as randomizer locations (core/game-hooks/shop_overrides.c). Independent
  // gate like kFeatures3_ItemOverrides. It owns one divergence: an armed shelf runs the
  // hook's own purchase instead of the vendored shelf handler, so it sells a finite,
  // assigned sequence and then stays empty, with the sold count kept in the hook-owned
  // span of the save block. Off: the vendored shelf handler runs byte-for-byte and not
  // one save byte is touched.
  kFeatures3_ShopOverrides         = 33554432,

  // The rupee pond's plan (core/game-hooks/pond_plan.c, pond_toss_draw.c). Independent
  // gate like kFeatures3_ItemOverrides. It owns five divergences inside the pond's own
  // handler: the price it asks for, the amount one throw takes, what that throw puts in
  // its bank, how long the purchase waits, and the gems shown flying in — plus one
  // hook-owned save byte counting the throws taken. Off: every one of those hooks hands
  // back the value the vendored expression already computed, no save byte is touched,
  // and the pond runs byte-for-byte.
  kFeatures3_PondPlan              = 67108864,

  // Gear art for substituted world items (core/game-hooks/gear_icon.c). Independent gate
  // like kFeatures3_ItemOverrides. Eight receipt ids — the blades and the shields — draw
  // with sprite palette row 5, whose upper half the game loads from the PLAYER's own
  // equipment, so a substituted one on a shelf, a drop or a standing pickup comes out in
  // the colours of the gear being carried rather than the gear being offered. It owns one
  // divergence: a world draw seam copies host-supplied fixed-palette tiles over the
  // animated-tile decode slot and forces that draw's OAM palette row to the row they were
  // quantized to. No CGRAM, no save byte, no timing, and the hold-up ceremony is not
  // touched — it already loads the row for the item it is granting. Off, or with no file
  // loaded, the decode and the palette row are exactly the vanilla expression.
  kFeatures3_GearArt               = 134217728,

  // Targeted dungeon-item grants (core/game-hooks/dungeon_item_grants.c). Independent gate
  // like kFeatures3_ItemOverrides. The four dungeon-flavoured families share one native
  // receive id each and the vanilla receipt credits whichever dungeon is loaded, so a
  // shuffled copy found elsewhere would land on the wrong one. It owns two divergences,
  // both inside misc.c's receipt: the byte a small key is added to becomes the named
  // dungeon's own earned-key count when that dungeon is not the loaded one, and the bit a
  // compass, big key or map sets becomes the named dungeon's bit. No save byte of its own —
  // both destinations are vanilla save-block bytes. Off: both seams return the caller's own
  // expression verbatim and no target is ever banked. It also owns two_lock_doors.c: a door that
  // takes a small key from one side and the big key from the other takes the big key from both.
  kFeatures3_DungeonItemGrants     = 268435456,

  // Retro bow (core/game-hooks/retro_bow.c). Independent gate like
  // kFeatures3_ItemOverrides. It owns one divergence, inside the bow handler's own shot
  // branch: the shot is paid for out of the wallet at the moment it is fired instead of
  // out of the arrow counter, and is refused when the wallet cannot pay. No save byte —
  // the costs are session state the host re-arms. Off: the branch is the vendored
  // expression verbatim, counter and all, and no rupee is ever touched.
  kFeatures3_RetroBow              = 536870912,

  // The archery host asks for a bow (core/game-hooks/archery_host.c). Independent gate like
  // kFeatures3_ItemOverrides, and deliberately NOT folded into kFeatures3_RetroBow: the game as
  // it shipped lets the minigame's fee be paid with an empty bow slot and hands over five shots
  // that can never be fired, so refusing the fee is a divergence in its own right and is wanted
  // (or not) on its own. It owns one divergence, inside the host's accept branch: the fee is
  // refused and his own message box says why. No save byte, no wallet movement either way.
  // Off: the branch is the vendored condition and the vendored line, verbatim.
  kFeatures3_ArcheryNeedsBow       = 1073741824,
  // Dialog pacing (core/game-hooks/dialog_pacing.c): the text engine's own step runs more than once
  // a frame (speed multiplier, hold A to accelerate) and a B press fills the current box. Off: one
  // step per frame and the joypad bytes untouched, the vendored engine verbatim.
  kFeatures3_DialogControls        = 2147483648u,
};

// Enum values for kRam_Features4 — how helpful the items are. The reference randomizer asks this as one
// four-step choice and patches eight ROM bytes per step; this app asks the switches apart (the item-power
// rows of the option catalog, shared/randomizer/ap-world/item-power/). Every bit here is phrased as a
// DIVERGENCE from the unmodified game, so a zero word is the game exactly as it shipped and the read side
// of each hook returns the vendored expression untouched.
enum {
  kFeatures4_NoFairyCatching     = 1,   // the net no longer bottles a fairy
  kFeatures4_NoByrnaBarrierGuard = 2,   // the blue barrier stops making the player untouchable
  kFeatures4_CapeDoubleMagic     = 4,   // the cape drains the meter twice as fast
  kFeatures4_SilverArrowsBossOnly = 8,  // silver arrows keep their extra bite for the last fight alone
  kFeatures4_NoPowderFairy       = 16,  // the powder leaves the lesser prize instead of a fairy
  kFeatures4_HammerWakesTablets  = 32,  // the hammer wakes the two tablets, as a beam blade does
  kFeatures4_SwordlessMedallions = 64,  // a medallion opens its door with no blade in hand
  kFeatures4_PullableCurtains    = 128, // a hanging cloth door is taken down by grabbing and pulling it
  kFeatures4_HammerHurtsLastFight = 256, // the last fight's two sprite types take hammer blows
  kFeatures4_HammerBreaksSeal    = 512, // the tower's seal breaks to a hammer instead of throwing it back

  // The three lights beside the lamp (core/game-hooks/dark_room_lights.c). Each says that merely
  // CARRYING that item lights an unlit room, through the same seam and with the same result as the
  // carried lamp: no meter charged, nothing held up, nothing to activate. A clear word leaves the
  // lamp as the only light, which is the game exactly as it shipped.
  kFeatures4_RodLightsDarkRoom       = 1024, // the rod that throws flame
  kFeatures4_MedallionLightsDarkRoom = 2048, // the first of the three medallions
  kFeatures4_RedCaneLightsDarkRoom   = 4096, // the red one of the two canes

  // The two item-throwing waters run on a plan (core/game-hooks/wish_pond_plan.c). Under it a pond
  // sells a numbered SEQUENCE of rungs instead of its native branch list: a rung states what the
  // fairy demands for it, takes that in one throw, and hands over what the rung carries. A clear bit
  // leaves both waters on their vendored branches, which is the game exactly as it shipped.
  kFeatures4_WishPondPlan            = 8192,

  // Gameplay settings that share the word (the item-power bits above come from the randomizer).
  // Once a hand that drops from the ceiling is defeated, the room's spawners are retired until the
  // room is left (core/game-hooks/wallmaster_gate.c).
  kFeatures4_WallmastersStayDefeated = 16384,
  // Walking speed, a two-bit field (core/game-hooks/walk_speed.c): 0 is the game as shipped, 1 is
  // one and a half times, 2 is double. Only the player's own walking is scaled.
  kFeatures4_WalkSpeedShift          = 15,
  kFeatures4_WalkSpeedMask           = 98304,
  // A room change that brings other enemy sheets does not keep the old room's enemies on screen
  // (core/game-hooks/room_sprite_clear.c). Bits 17, 18 and 31 belong to hooks that name their own bit.
  kFeatures4_ClearOldRoomEnemies     = 1u << 19,
};

// Enum values for kRam_Features5 — randomizer capacity extras. Same contract as word 4: every bit is a
// DIVERGENCE from the unmodified game, so a zero word leaves every seam on its vendored expression.
enum {
  // A capacity upgrade's borrowed receipt (ten bombs, ten arrows, the magic refill, fifty rupees) hands
  // over the profile's pickup bonus instead of its native goods (core/game-hooks/upgrade_bonus.c).
  kFeatures5_CapacityBonus = 1,

  // Story events (core/game-hooks/events/, core/game-hooks/story_events.c). The game keeps almost no
  // event log: where it needs to know how far a file has come it reads an ITEM and treats owning it
  // as proof. These fields make each such site read the recorded event instead, and let a seed choose
  // what a gate asks for. Every field at zero is the item reading, the vendored expression verbatim;
  // zero is reached only through Vanilla Safe, since a fresh profile arms the event reading.
  //
  // The ledger: one bit per event the game never records, in the hook-owned save bytes
  // (SRM_EVENT_LEDGER). Clear, no hook save byte is written.
  kFeatures5_EventLedger      = 2,
  // The scenes that read a beam blade as "the pedestal ceremony happened" (the captive's cell and
  // sanctuary preps, the elder's death prep, the overworld song set, five hint lines) read the
  // pedestal's own event bit instead.
  kFeatures5_PedestalScenes   = 4,
  // Multi-bit fields. Each is a small enum or a count; a mask and a shift name it below.
  // PedestalGate: what the pedestal asks for. 0 three pendants held (vendored) · 1 the three Light
  // World dungeons cleared · 2 any three dungeons cleared · 3 always open · 4-7 a count of pendants
  // held, value - 3 (1 to 3, with 7 unused).
  kFeatures5_PedestalGateMask  = 7u << 3,
  kFeatures5_PedestalGateShift = 3,
  // SahasrahlaGate: 0 the courage pendant held (vendored) · 1 the eastern palace cleared.
  kFeatures5_SahasrahlaGate    = 1u << 6,
  // BarrierGate: what breaks the castle barrier. 0 a blade that cuts it (vendored) · 1 the pedestal
  // claimed · 2 all pendants held · 3 the three Light World dungeons cleared.
  kFeatures5_BarrierGateMask   = 3u << 7,
  kFeatures5_BarrierGateShift  = 7,
  // BombShopGate: when the big bomb goes on sale. 0 crystals 5 and 6 held and the smiths reunited
  // (vendored) · 1 the two dungeons holding those crystals cleared · 2 the tower count met.
  kFeatures5_BombShopGateMask  = 3u << 9,
  kFeatures5_BombShopGateShift = 9,
  // TowerCount: crystals held or Dark World dungeons cleared before the tower opens, 0 to 7.
  // TowerCountKind: 0 crystals held · 1 dungeons cleared. A zero count with kind 0 is vendored.
  kFeatures5_TowerCountMask    = 7u << 11,
  kFeatures5_TowerCountShift   = 11,
  kFeatures5_TowerCountKind    = 1u << 14,
  // GanonCount / GanonCountKind: same, before the last boss takes damage.
  kFeatures5_GanonCountMask    = 7u << 15,
  kFeatures5_GanonCountShift   = 15,
  kFeatures5_GanonCountKind    = 1u << 18,
  // PyramidHole: 0 after the second tower fight (vendored) · 1 open from the start · 2 open once the
  // tower count is met.
  kFeatures5_PyramidHoleMask   = 3u << 19,
  kFeatures5_PyramidHoleShift  = 19,
  // The tower's boss music reads the boss room's own bit instead of the wisdom pendant.
  kFeatures5_HeraMusic         = 1u << 21,
  // The weathervane scene and the stump's shovel offer read the weathervane's event bit instead of
  // the flute's level.
  kFeatures5_VaneScene         = 1u << 22,
  // The mountain respawn on the continue menu reads "the old man was brought home" instead of the
  // mirror.
  kFeatures5_MountainRespawn   = 1u << 23,
  // BombShopSmith: 0 the smiths are also asked for (vendored) · 1 not asked. Read only while
  // BombShopGate is 0.
  kFeatures5_BombShopSmith     = 1u << 24,
  // The four possession-gated re-offers with no giver bit of their own (the powder bag, the stump's
  // shovel, the falling boss reward, the cave bat) read the ledger, falling back to the item on a
  // file older than the ledger.
  kFeatures5_GiverReoffer      = 1u << 25,
  // Every story field above, for the parity mask.
  kFeatures5_StoryMask         = 0x03fffffeu,

  // Online multiworld (core/game-hooks/foreign_item.c, death_link.c). Both are divergences, so both
  // sit in the parity mask. ApOnline: an override table may hold the foreign-item sentinel, whose
  // pickup runs the native ceremony and puts nothing in the inventory. ApDeathLink: a host kill runs
  // the game's own death path, and every death is reported to the host once.
  kFeatures5_ApOnline          = 1u << 26,
  kFeatures5_ApDeathLink       = 1u << 27,
  // Quiet receipts (core/game-hooks/receipt_grant.c, receipt_messages.c): a delivered rupee, bomb or
  // arrow goes straight into the wallet, bag or quiver with no hold-up, and a placed one's armed
  // silent line shows no text. One bit per kind. Divergences, so they sit in the parity mask.
  kFeatures5_QuietRupees       = 1u << 28,
  kFeatures5_QuietBombs        = 1u << 29,
  kFeatures5_QuietArrows       = 1u << 30,
  kFeatures5_QuietMask         = 7u << 28,
};

// Enum values for kRam_Features6. Same contract as word 4: a zero word is the unmodified game.
enum {
  // A statue Link holds moves in all eight directions (core/game-hooks/statue_hold.c).
  kFeatures6_StatuesAnyWay = 1,
};

#define enhanced_features0 (*(uint32*)(g_ram+0x64c))
#define enhanced_features1 (*(uint32*)(g_ram+0x65c))
#define enhanced_features2 (*(uint32*)(g_ram+0x660))
#define enhanced_features3 (*(uint32*)(g_ram+0x664))
#define enhanced_features4 (*(uint32*)(g_ram+0x668))
#define enhanced_features5 (*(uint32*)(g_ram+0x66c))
#define enhanced_features6 (*(uint32*)(g_ram+0xe4a0))
#define msu_curr_sample (*(uint32*)(g_ram+0x650))
#define msu_volume (*(uint8*)(g_ram+0x654))
#define msu_track (*(uint8*)(g_ram+0x655))
#define hud_inventory_order ((uint8*)(g_ram + 0x225)) // 4x6 bytes
#define hud_cur_item_x (*(uint8*)(g_ram+0x656))
#define hud_cur_item_l (*(uint8*)(g_ram+0x657))
#define hud_cur_item_r (*(uint8*)(g_ram+0x658))



// The values the sync loop in zelda_rtl.c pushes into the WRAM gate words each frame, indexed the same
// way as kGateWordCount. The three legacy names alias slots 0-2 so every existing call site keeps
// compiling and writing to exactly the same storage.
extern uint32 g_wanted_gate_words[kGateWordCount];
#define g_wanted_zelda_features (g_wanted_gate_words[0])
#define g_wanted_zelda_features1 (g_wanted_gate_words[1])
#define g_wanted_zelda_features2 (g_wanted_gate_words[2])

// The gate word actually landed in WRAM this frame for |index| — i.e. after SyncGateWords applies the
// Vanilla Safe mask — unlike g_wanted_gate_words[index], which is whatever was last requested and may
// not survive it. Defined in zelda_rtl.c alongside kGateWordRamAddr/SyncGateWords. Reads 0 before the
// very first SyncGateWords() call, since WRAM starts zeroed and nothing has synced into it yet — the
// honest answer for "what is in effect" before any frame has run.
uint32 ZeldaGetEffectiveGateWord(int index);

// Opt-in gate on top of a wide view merely being configured: extends the sprite spawn, spawner-activity
// and room-clear windows to the rendered view instead of the original 256x224 area. A macro, not an inline,
// because enhanced_features2 resolves through g_ram, which is declared in variables.h and is not visible
// here; expanding at the use site keeps this header free of that dependency.
#define Wide_PlayArea() (Wide_Active() && (enhanced_features2 & kFeatures2_WidescreenPlayArea))

#endif  // ZELDA3_FEATURES_H_
