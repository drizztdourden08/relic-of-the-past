/* @layer core-game-hooks @kind native */
// THE allocation of the hook-owned save bytes: one registry, no address written twice.
//
// WHY THE SPAN EXISTS. Several hooks need a fact to survive a save and a reload, and no
// saveload struct may grow (the state-layout probe is pinned). The battery block is the
// way through: SaveGameFile (messaging.c) copies and checksums the whole 0x500 bytes at
// g_ram 0xF000, and a save state snapshots all of WRAM, so a byte placed inside the block
// is carried by BOTH save paths with no struct change at all. The 0xF406-0xF4FD run is
// written by nothing else in the entire tree (verified: no g_ram access and no offset
// table entry reaches it), and reads as zero on a vanilla file, so a vanilla read of a
// file we wrote sees bytes it never looks at, and a vanilla file we read hands every hook
// its own "nothing recorded yet".
//
// WHY IT IS ONE FILE. The claims below were allocated independently, in separate features,
// and the prose in each owner drifted into re-describing its neighbours. Every address now
// has exactly one definition, here, and the compile-time checks at the bottom fail the
// build if two claims overlap or one leaves the span. An owner keeps its own accessor
// macro, built from these constants; no hook file spells a 0xF4xx literal any more.
//
// ADDING A CLAIM. Insert it in ASCENDING address order, give it a base and a count, name
// the owner and the meaning, and add the two matching asserts. The gaps (0xF406-0xF40F,
// 0xF41F, 0xF49A-0xF49F, 0xF4A1-0xF4AF, 0xF4EA-0xF4FB) are free.
//
// THE TS MIRROR. packages/game-core/src/save-file/hook-save-bytes.ts restates these
// addresses for the offline save-file reader;
// apps/desktop/tests/randomizer/hook-save-bytes.keep.test.ts
// parses THIS header and fails if the two ever disagree.
#ifndef GAME_HOOKS_SAVE_BYTES_H
#define GAME_HOOKS_SAVE_BYTES_H

// The battery block the game saves and checksums, and the run inside it that is ours.
#define SAVE_BLOCK_BASE 0xF000
#define HOOK_SAVE_FIRST 0xF406
#define HOOK_SAVE_LAST 0xF4FD

// ─── 0xF410-0xF412: npc_overrides.c, substitution-completion bits ───
// One bit per substitutable possession-gated giver, keyed by the vanilla receive id its
// script grants. Byte 0 bits 0-7, byte 1 bits 0-6, byte 2 bits 0-2; the rest reserved.
// Bytes 0 and 1 are progress-buffer entries [21] and [22], byte 2 is [25].
#define SRM_SUBSTITUTION_TAKEN 0xF410
#define SRM_SUBSTITUTION_TAKEN_COUNT 3

// ─── 0xF413: capacity_profile.c, wallet ladder index ───
// The rung of the hook-owned wallet ladder (capacity_tiers.h) this file has climbed to;
// the rupee ceiling follows it. Progress-buffer entry [26].
#define SRM_WALLET_LADDER_INDEX 0xF413

// ─── 0xF414-0xF416: capacity_profile.c, empty-rung flags ───
// One flag per counted family, in family order: explosives, projectiles, meter. The
// family's native byte keeps its vanilla meaning (0 = the first native level) and the
// flag says the family is still BELOW it, so a vanilla read never sees an out-of-grid
// index. Progress-buffer entries [27], [28] and [29].
#define SRM_EMPTY_RUNG 0xF414
#define SRM_EMPTY_RUNG_COUNT 3

// ─── 0xF417-0xF418: prize_grants.c, reward-handed-over bits ───
// One bit per palace index (0-12): this dungeon's falling reward was handed over. Read
// alongside the vanilla pendant/crystal expression by the two room tags, so a substituted
// reward stops respawning and the arena door opens without the inventory bit being faked.
#define SRM_PRIZE_TAKEN 0xF417
#define SRM_PRIZE_TAKEN_COUNT 2

// ─── 0xF419: prize_grants.c, crystal in flight ───
// The crystal bit the receipt currently in flight must bank, 0 for none. Banked up front
// so an interrupted cutscene cannot lose the item; the rising-crystal seam re-ORs it.
#define SRM_PENDING_CRYSTAL 0xF419

// ─── 0xF41A: pond_plan.c, throws taken ───
// How many throws of the planned pond sequence have been paid for. Never rewinds, so no
// prize is handed out twice and the pond cannot be farmed.
#define SRM_POND_THROWS 0xF41A

// ─── 0xF41B-0xF41C: wish_pond_plan.c, throws taken at each item-throwing water ───
// How many throws of the planned rung sequence each of the two ponds has been paid for, in the
// order wish_pond_plan.c counts them: the light world water first, the dark world one second.
// Two bytes and not one, because the ponds sell separate sequences and a shared counter would let
// a throw into one water spend the other's rung. Neither rewinds, so no rung pays out twice.
#define SRM_WISH_POND_THROWS 0xF41B
#define SRM_WISH_POND_THROWS_COUNT 2

// ─── 0xF41D: smith_sword.c, the sword the smiths keep ───
// The sword level handed over when the tempering is paid, as 0x80 | level, and 0 while the
// smiths hold nothing. The game writes 255 over the level at that moment and never keeps it,
// so this is the one place it survives until the pickup.
#define SRM_SWORD_AT_SMITHS 0xF41D

// ─── 0xF41E: mushroom_held.c, the Mushroom behind the Magic Powder ───
// 1 while a Mushroom is held together with the Magic Powder, 0 otherwise. Both items live in
// one native byte (0xF344: 1 Mushroom, 2 Powder), so a byte that reads Powder has no room to
// say a Mushroom is held too. Read only while that byte reads Powder, and written only while
// a randomizer grant seam is open. Zero on a vanilla file.
#define SRM_MUSHROOM_BEHIND_POWDER 0xF41E

// ─── 0xF420-0xF43E: shop_table.c, sold counters ───
// One byte per canonical shelf slot: how many of that slot's armed steps have been
// bought. A plain byte, not a bit dance, so a counter read is one load.
#define SRM_SHOP_SOLD 0xF420
#define SRM_SHOP_SOLD_COUNT 31

// ─── 0xF43F-0xF456: events/event_ledger.c, the event ledger ───
// One bit per event the game never records for itself (events/event_ids.h names them; the
// bit index is a save-file fact and never moves). Written only while kFeatures5_EventLedger
// is set, by a test-and-set, so a save-state rewind that replays a trigger frame changes
// nothing. Zero on a vanilla file.
#define SRM_EVENT_LEDGER 0xF43F
#define SRM_EVENT_LEDGER_COUNT 24

// ─── 0xF457-0xF458: ap_received_index.c, online items received ───
// How many items of the multiworld server's received list this file has already taken, as a
// little-endian 16-bit count. The host owns the meaning and writes it; the core only keeps it,
// so it travels with the battery save and with a save state. Zero on a vanilla file.
#define SRM_AP_RECEIVED_INDEX 0xF457
#define SRM_AP_RECEIVED_INDEX_COUNT 2

// ─── 0xF459-0xF45C: ap_room_hash.c, online room identity ───
// A 32-bit FNV-1a hash of the multiworld room's seed name, little-endian. Written by the host
// on the file's first delivery from a room; a file holding another room's hash takes nothing.
// Zero on a vanilla file and on a file no room has delivered to yet.
#define SRM_AP_ROOM_HASH 0xF459
#define SRM_AP_ROOM_HASH_COUNT 4

// ─── 0xF45D-0xF462: host_menu_gear.c, the best gear this file has held ───
// One byte per gear kind of WasmHostSetGear, in its order: sword, shield, mail, arrow type,
// gloves, boomerang.
// The host menu lets the player wear less than the best, so the worn tier cannot say what the
// file owns. Only raised, and only while the host's takeover is in force. Zero on a new file
// and on any file the host menu never opened on.
#define SRM_GEAR_OWNED 0xF45D
#define SRM_GEAR_OWNED_COUNT 6

// ─── 0xF463: shared_slots.c, items that share one byte ───
// Bits of shared_slots.h: both boomerangs, the shovel and the flute. Zero outside a seed.
#define SRM_SHARED_SLOTS 0xF463

// ─── 0xF464: ap_received_index.c, online items taken ahead of the index ───
// The host hands the capacity upgrades of a batch over first, before the items in front of them
// in the server's list. This counts the upgrades past SRM_AP_RECEIVED_INDEX the file already
// took, so a reload in the middle of a batch does not take them again. Zero on a vanilla file.
#define SRM_AP_TAKEN_AHEAD 0xF464

// ─── 0xF465-0xF475: map_memory.c, outdoor screens walked on ───
// One bit per outdoor screen of either world, then one per special area. Written only while
// kFeatures2_MapMemory is set. Zero on a vanilla file.
#define SRM_MAP_SCREENS 0xF465
#define SRM_MAP_SCREENS_COUNT 17

// ─── 0xF476-0xF481: map_memory.c, things a room has shown ───
// One bit per entry of kMapSeen: a chest that appeared, a cracked floor that was opened, a dark room
// that was lit, a place outside that lay under a bush, a rock, a grave or a tree. The same gate. Zero on
// a vanilla file.
#define SRM_MAP_SEEN 0xF476
#define SRM_MAP_SEEN_COUNT 12

// ─── 0xF482-0xF499: minigames/, what each minigame of a seed has given so far ───
// SRM_MINIGAME_RESULTS_READ: two bytes per game with a result list (the three chest games, the
// digging game), how many results were read from the front of it. SRM_MINIGAME_ROUNDS: one byte per
// game, archery the last, the rounds paid for. SRM_ARCHERY_GOALS_REACHED: one bit per archery goal.
// SRM_MINIGAME_ITEMS_GIVEN: two bytes per game, one bit per item of the seed handed over. None of
// them rewinds, so no result comes twice. All zero outside a seed. The two games in the clearing of
// the flute boy keep theirs in their own bytes, at 0xF4C0.
#define SRM_MINIGAME_RESULTS_READ 0xF482
#define SRM_MINIGAME_RESULTS_READ_COUNT 8
#define SRM_MINIGAME_ROUNDS 0xF48A
#define SRM_MINIGAME_ROUNDS_COUNT 5
#define SRM_ARCHERY_GOALS_REACHED 0xF48F
#define SRM_MINIGAME_ITEMS_GIVEN 0xF490
#define SRM_MINIGAME_ITEMS_GIVEN_COUNT 10

// ─── 0xF4A0: start_items.c, the items a seed lets a new file begin with ───
// One when this file has them. Written together with the items, zero outside such a seed.
#define SRM_START_ITEMS_GIVEN 0xF4A0
// The pieces of the Triforce the file holds, in a seed whose goal asks for them (seed_goal.c).
#define SRM_GOAL_PIECES 0xF4A1

// ─── 0xF4B0-0xF4BF: moved_entrances.c, the moved doors Link has used ───
// One bit per entrance number of the game's own table. Zero outside a seed that moves entrances.
#define SRM_DOORS_USED 0xF4B0
#define SRM_DOORS_USED_COUNT 16

// ─── 0xF4C0-0xF4C7: grove/grove_save.c, the two games in the clearing of the flute boy ───
// The Light World's game first in each. SRM_GROVE_WON: a word per game, bits 0-9 the items of the seed
// handed over, bits 10-14 the most rounds won in a row, bit 15 the first win already rewarded.
// SRM_GROVE_TRIES: how often each was played, which picks the numbers and the price of a seed's game.
// SRM_GROVE_RESULTS_READ: how many results of a seed's list were read. Zero on a vanilla file.
#define SRM_GROVE_WON 0xF4C0
#define SRM_GROVE_WON_COUNT 4
#define SRM_GROVE_TRIES 0xF4C4
#define SRM_GROVE_TRIES_COUNT 2
#define SRM_GROVE_RESULTS_READ 0xF4C6
#define SRM_GROVE_RESULTS_READ_COUNT 2

// ─── 0xF4C8-0xF4D3: teller_visits.c, what the fortune tellers of a seed sold ───
// Bytes 0-3: how often each kind of help was sold (reading, hint, clear hint, way). Bytes 4-11: the
// last four places they spoke of, a word each, the place's number plus one. Zero on a vanilla file.
#define SRM_TELLER 0xF4C8
#define SRM_TELLER_COUNT 12

// ─── 0xF4D4-0xF4D7: game_time.c, the time that has passed in this file's world ───
// A 32-bit count, little-endian, a thousand units an hour of the game's day. The host counts and writes it
// for the calendar of the seasons and the light. Zero on a file that never ran with a calendar.
#define SRM_GAME_TIME 0xF4D4
#define SRM_GAME_TIME_COUNT 4

// ─── 0xF4D8-0xF4DA: flight/flight_rules.c, where the bird may bring the player back to ───
// SRM_FLIGHT_BEEN: one bit per landing place he has been to, a byte per world, the Light World first.
// SRM_FLIGHT_DARK_SEEN: 1 once he has stood in the Dark World. Only written while a seed asks for it.
#define SRM_FLIGHT_BEEN 0xF4D8
#define SRM_FLIGHT_BEEN_COUNT 2
#define SRM_FLIGHT_DARK_SEEN 0xF4DA

// ─── 0xF4DB-0xF4DC: one_hit.c, the seconds a seed's one hit has waited ───
// Counted only while the seed waits for a number of minutes, and only in play. Zero in every other file.
#define SRM_ONE_HIT_SECONDS 0xF4DB

// ─── 0xF4DD-0xF4E8: traps/seed_traps.c and traps/trap_online.c, the traps this file received and has not played out ───
// SRM_TRAPS_WAITING: how many of each kind wait for a calm moment. SRM_TRAP_HELD: the trap whose receipt is
// up, its kind plus one. SRM_TRAP_SENT: the last trap a room sent, its kind plus one, and SRM_TRAP_SENT_AT, two
// bytes: the received index at that moment. Only written when a seed's trap is picked up, zero in every other file.
#define SRM_TRAPS_WAITING 0xF4DD
#define SRM_TRAPS_WAITING_COUNT 8
#define SRM_TRAP_HELD 0xF4E5
#define SRM_TRAP_SENT 0xF4E6
#define SRM_TRAP_SENT_AT 0xF4E7

// ─── 0xF4E9: companions.c, those who wait outside for the player ───
// One bit per companion: the big bomb, the old man, the smith, the locksmith, the monkey, the locked
// chest. Set when the player went in without one, cleared when that one is with him again. Zero outside a seed.
#define SRM_COMPANIONS_WAIT 0xF4E9

// ─── 0xF4EA-0xF4EB: the riddles of the second cartridge and the sword technique ───
// SRM_RIDDLES: bits 0-3, the riddle that is asked (0 none yet, 11 all solved); bit 4, Link knows the
// technique; bits 5-7, what a spin under way is doing (handheld/sword_technique.c). SRM_RIDDLE_BASKET:
// bits 0-3, 0 no basket, 1 an empty one, 2 and up the catch in it; bit 6, the seller of the bee
// shop has seen a Golden Bee (handheld/bee_shop_seller.c); bit 7, a Like Like has the Mirror Shield
// (handheld/eaten_shield.c). Zero while the options are off.
#define SRM_RIDDLES 0xF4EA
#define SRM_RIDDLE_BASKET 0xF4EB

// ─── 0xF4EC-0xF4F1: the place a normal save was made at, for the option that goes on there ───
// All zero: no such place, the start menu is the original one.
#define SRM_SAVED_PLACE 0xF4EC
#define SRM_SAVED_PLACE_COUNT 6

// ─── 0xF4F2: the option that plays the harp of the Great Fairy once ───
// 1 once it was heard on this file.
#define SRM_HARP_HEARD 0xF4F2

// ─── 0xF4F3-0xF4F5: shop_table.c, the sold counters of the second cartridge's shop ───
// Its three shelves are the slots behind the ones 0xF420 has room for. Zero without that shop.
#define SRM_BEE_SHOP_SOLD 0xF4F3
#define SRM_BEE_SHOP_SOLD_COUNT 3

// ─── 0xF4FC-0xF4FD: gba_sword_parts.c, the Four Sword of the extra dungeon ───
// SRM_FOUR_SWORD_PARTS: bits 0-3, one per part of the sword the file holds, in the order of
// the second cartridge's own byte (0x030038E3). SRM_PALACE_DONE: bits 0-3, the altar of that
// boss room was emptied; bit 4, the last fight of the dungeon was won. Only written inside
// the extra dungeon or by one of its items arriving, so both are zero on every other file.
#define SRM_FOUR_SWORD_PARTS 0xF4FC
#define SRM_PALACE_DONE 0xF4FD

// ─── Compile-time checks ───
// Claims are listed in ascending address order above, so "each base is at or past the end
// of the one before it" is exactly the no-overlap property; the first and last bounds keep
// the whole allocation inside the span.
_Static_assert(SRM_SUBSTITUTION_TAKEN >= HOOK_SAVE_FIRST,
               "hook save bytes must start at or after 0xF406");
_Static_assert(SRM_WALLET_LADDER_INDEX >= SRM_SUBSTITUTION_TAKEN + SRM_SUBSTITUTION_TAKEN_COUNT,
               "wallet ladder index overlaps the substitution-completion bits");
_Static_assert(SRM_EMPTY_RUNG >= SRM_WALLET_LADDER_INDEX + 1,
               "empty-rung flags overlap the wallet ladder index");
_Static_assert(SRM_PRIZE_TAKEN >= SRM_EMPTY_RUNG + SRM_EMPTY_RUNG_COUNT,
               "reward-handed-over bits overlap the empty-rung flags");
_Static_assert(SRM_PENDING_CRYSTAL >= SRM_PRIZE_TAKEN + SRM_PRIZE_TAKEN_COUNT,
               "crystal in flight overlaps the reward-handed-over bits");
_Static_assert(SRM_POND_THROWS >= SRM_PENDING_CRYSTAL + 1,
               "pond throw counter overlaps the crystal in flight");
_Static_assert(SRM_WISH_POND_THROWS >= SRM_POND_THROWS + 1,
               "wish pond throw counters overlap the rupee pond throw counter");
_Static_assert(SRM_SWORD_AT_SMITHS >= SRM_WISH_POND_THROWS + SRM_WISH_POND_THROWS_COUNT,
               "the smiths' sword overlaps the wish pond throw counters");
_Static_assert(SRM_MUSHROOM_BEHIND_POWDER >= SRM_SWORD_AT_SMITHS + 1,
               "the Mushroom behind the Powder overlaps the smiths' sword");
_Static_assert(SRM_SHOP_SOLD >= SRM_MUSHROOM_BEHIND_POWDER + 1,
               "shelf sold counters overlap the Mushroom behind the Powder");
_Static_assert(SRM_EVENT_LEDGER >= SRM_SHOP_SOLD + SRM_SHOP_SOLD_COUNT,
               "event ledger overlaps the shelf sold counters");
_Static_assert(SRM_AP_RECEIVED_INDEX >= SRM_EVENT_LEDGER + SRM_EVENT_LEDGER_COUNT,
               "online received index overlaps the event ledger");
_Static_assert(SRM_AP_ROOM_HASH >= SRM_AP_RECEIVED_INDEX + SRM_AP_RECEIVED_INDEX_COUNT,
               "online room hash overlaps the online received index");
_Static_assert(SRM_GEAR_OWNED >= SRM_AP_ROOM_HASH + SRM_AP_ROOM_HASH_COUNT,
               "owned gear overlaps the online room hash");
_Static_assert(SRM_SHARED_SLOTS >= SRM_GEAR_OWNED + SRM_GEAR_OWNED_COUNT,
               "shared slots overlap the owned gear");
_Static_assert(SRM_AP_TAKEN_AHEAD >= SRM_SHARED_SLOTS + 1,
               "online items taken ahead overlap the shared slots");
_Static_assert(SRM_MAP_SCREENS >= SRM_AP_TAKEN_AHEAD + 1,
               "the walked screens overlap the online items taken ahead");
_Static_assert(SRM_MAP_SEEN >= SRM_MAP_SCREENS + SRM_MAP_SCREENS_COUNT,
               "the things a room has shown overlap the walked screens");
_Static_assert(SRM_MINIGAME_RESULTS_READ >= SRM_MAP_SEEN + SRM_MAP_SEEN_COUNT,
               "minigame results read overlap the things a room has shown");
_Static_assert(SRM_MINIGAME_ROUNDS >= SRM_MINIGAME_RESULTS_READ + SRM_MINIGAME_RESULTS_READ_COUNT,
               "minigame rounds overlap the minigame results read");
_Static_assert(SRM_ARCHERY_GOALS_REACHED >= SRM_MINIGAME_ROUNDS + SRM_MINIGAME_ROUNDS_COUNT,
               "archery goals overlap the minigame rounds");
_Static_assert(SRM_MINIGAME_ITEMS_GIVEN >= SRM_ARCHERY_GOALS_REACHED + 1,
               "minigame items given overlap the archery goals");
_Static_assert(SRM_START_ITEMS_GIVEN >= SRM_MINIGAME_ITEMS_GIVEN + SRM_MINIGAME_ITEMS_GIVEN_COUNT,
               "the start items overlap the minigame items given");
_Static_assert(SRM_DOORS_USED >= SRM_START_ITEMS_GIVEN + 1,
               "the used doors overlap the starting items");
_Static_assert(SRM_GROVE_WON >= SRM_DOORS_USED + SRM_DOORS_USED_COUNT,
               "the games in the grove overlap the start items");
_Static_assert(SRM_GROVE_TRIES >= SRM_GROVE_WON + SRM_GROVE_WON_COUNT && SRM_GROVE_RESULTS_READ >= SRM_GROVE_TRIES + SRM_GROVE_TRIES_COUNT,
               "the bytes of the games in the grove overlap each other");
_Static_assert(SRM_TELLER >= SRM_GROVE_RESULTS_READ + SRM_GROVE_RESULTS_READ_COUNT,
               "what the fortune tellers sold overlaps the games in the grove");
_Static_assert(SRM_GAME_TIME >= SRM_TELLER + SRM_TELLER_COUNT,
               "the game time overlaps what the fortune tellers sold");
_Static_assert(SRM_FLIGHT_BEEN >= SRM_GAME_TIME + SRM_GAME_TIME_COUNT && SRM_FLIGHT_DARK_SEEN >= SRM_FLIGHT_BEEN + SRM_FLIGHT_BEEN_COUNT,
               "the bytes of the flights overlap the game time or each other");
_Static_assert(SRM_ONE_HIT_SECONDS >= SRM_FLIGHT_DARK_SEEN + 1,
               "the wait of the one hit overlaps the bytes of the flights");
_Static_assert(SRM_TRAPS_WAITING >= SRM_ONE_HIT_SECONDS + 2 && SRM_TRAP_HELD >= SRM_TRAPS_WAITING + SRM_TRAPS_WAITING_COUNT && SRM_TRAP_SENT > SRM_TRAP_HELD && SRM_TRAP_SENT_AT > SRM_TRAP_SENT,
               "the waiting traps overlap the wait of the one hit or each other");
_Static_assert(SRM_COMPANIONS_WAIT >= SRM_TRAP_SENT_AT + 2,
               "the waiting companions overlap the waiting traps");
_Static_assert(SRM_RIDDLES >= SRM_COMPANIONS_WAIT + 1 && SRM_RIDDLE_BASKET >= SRM_RIDDLES + 1,
               "the riddles overlap the waiting companions or each other");
_Static_assert(SRM_SAVED_PLACE >= SRM_RIDDLE_BASKET + 1,
               "the saved place overlaps the riddles");
_Static_assert(SRM_HARP_HEARD >= SRM_SAVED_PLACE + SRM_SAVED_PLACE_COUNT,
               "the heard harp overlaps the saved place");
_Static_assert(SRM_BEE_SHOP_SOLD >= SRM_HARP_HEARD + 1,
               "the sold counters of the bee shop overlap the heard harp");
_Static_assert(SRM_FOUR_SWORD_PARTS >= SRM_BEE_SHOP_SOLD + SRM_BEE_SHOP_SOLD_COUNT,
               "the Four Sword parts overlap the sold counters of the bee shop");
_Static_assert(SRM_PALACE_DONE >= SRM_FOUR_SWORD_PARTS + 1,
               "the extra dungeon's done bits overlap the Four Sword parts");
_Static_assert(SRM_PALACE_DONE <= HOOK_SAVE_LAST,
               "hook save bytes must end at or before 0xF4FD");

#endif  // GAME_HOOKS_SAVE_BYTES_H
