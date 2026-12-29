/* @layer core-game-hooks @kind native */
/**
 * The four parts of the Four Sword.
 *
 * Each of the four boss rooms of this dungeon holds one part of the sword (room table ROM
 * 0x081750A8, one bit each in the cartridge's byte 0x030038E3). In these rooms the cartridge's
 * prize tags give no crystal and no heart container: once the boss is beaten they put the
 * sword on the altar (tag 0x15 at ROM 0x08079B8C, tag 0x25 at ROM 0x0807A280, both calling
 * 0x080D5188). Taking it sets the part's bit (ROM 0x080D5084). The barrier of the hub throws
 * every blow back until all four bits are set (ROM 0x080F800E).
 *
 * The bits are kept in SRM_FOUR_SWORD_PARTS, in the cartridge's order. SRM_PALACE_DONE says
 * which altars were emptied and whether the last fight was won. In a file whose items are
 * handed out by a seed, the altar shows and gives the seed's item for that place
 * (standing_overrides.c), and a part arrives as one of the four items kSwordPartFirstId to kSwordPartLastId.
 *
 * Gate: every entry point answers for the base game unless the dungeon's data is loaded and
 * its setting is on. The two save bytes are only written from inside the dungeon's rooms or
 * by one of its four items, which are items only while that gate is open.
 */
#include "gba_sword_parts.h"

#include "game_hooks_internal.h"
#include "save_bytes.h"
#include "src/variables.h"

enum {
  kBossBeatenInRoom = 0x8000,
  kSolvedSound = 0x1b,
  kPrizeDelay = 0x80,
};

static bool PalaceOffered(void) {
  return GbaAlttp_IsAvailable() && GbaAlttp_IsExtraDungeonEnabled();
}

int GbaSwordParts_RoomPart(void) {
  if (!GbaAlttp_IsBakedRoomActive())
    return -1;
  MemBlk rooms = GbaAlttpAsset(kGbaAssetSwordRooms);
  for (int part = 0; part < kSwordPartCount && (size_t)part < rooms.size / sizeof(uint16); part++) {
    if (WORD(rooms.ptr[part * sizeof(uint16)]) == dungeon_room_index)
      return part;
  }
  return -1;
}

bool GbaSwordParts_AltarEmptied(int part) {
  return (g_ram[SRM_PALACE_DONE] & 1 << part) != 0;
}

void GbaSwordParts_Hold(int part) {
  g_ram[SRM_FOUR_SWORD_PARTS] |= 1 << part;
}

// In a seed the item of this place is received here, as at any other standing item. A session
// that armed none reads the done bit through the progress buffer and hands its item out later,
// so the altar gives no part by itself.
void GbaSwordParts_TakeFromAltar(int k, int part) {
  g_ram[SRM_PALACE_DONE] |= 1 << part;
  if (GameHook_OverrideAltarGrant(k) || GrantSeamOpen())
    return;
  GbaSwordParts_Hold(part);
  item_receipt_method = 0;
  Link_ReceiveItem(GbaSwordReceipt_HoldUp(part), 0);
}

bool GbaAlttp_HasFourSwordParts(void) {
  return PalaceOffered() && (g_ram[SRM_FOUR_SWORD_PARTS] & kSwordPartsAll) == kSwordPartsAll;
}

uint8 GbaAlttp_PalaceDoneBits(void) {
  return PalaceOffered() ? g_ram[SRM_PALACE_DONE] : 0;
}

void GbaAlttp_LastFightWon(void) {
  if (GbaAlttp_IsBakedRoomActive())
    g_ram[SRM_PALACE_DONE] |= kPalaceDone_LastFight;
}

// The cartridge's branch for these rooms: the menu is given back, the prize wait is set, the
// tag is cleared, its sound 0x7B plays (the engine's solved chime: both play it from the same
// room tags) and the sword is put on the altar.
bool GbaAlttp_RunPrizeTag(int k) {
  if (!GbaAlttp_IsBakedRoomActive())
    return false;
  if (!(dung_savegame_state_bits & kBossBeatenInRoom))
    return true;
  flag_block_link_menu = 0;
  byte_7E04C2 = kPrizeDelay;
  dung_hdr_tag[k] = 0;
  sound_effect_2 = kSolvedSound;
  GbaAltarSword_Spawn();
  return true;
}

// The cartridge's tag 0x15 in these rooms: with the boss beaten the doors open as the engine
// opens them, the tag is cleared, the dungeon's music comes back after the boss music and the
// sword is put on the altar.
bool GbaAlttp_RunPrizeDoorTag(int k) {
  if (!GbaAlttp_IsBakedRoomActive())
    return false;
  if (!(dung_savegame_state_bits & kBossBeatenInRoom))
    return true;
  dung_flag_trapdoors_down = 0;
  dung_cur_door_pos = 0;
  door_animation_step_indicator = 0;
  submodule_index = 5;
  dung_hdr_tag[k] = 0;
  music_control = GbaAlttp_DungeonMusic();
  GbaAltarSword_Spawn();
  return true;
}

bool GbaAlttp_BarrierRepels(bool *repels) {
  if (!GbaAlttp_IsBakedRoomActive())
    return false;
  *repels = !GbaAlttp_HasFourSwordParts();
  return true;
}

// The four items of a seed. They are items only while the dungeon is offered.
bool GbaAlttp_IsSwordPartGrantId(uint8 item) {
  return item >= kSwordPartFirstId && item <= kSwordPartLastId && PalaceOffered();
}

uint8 GbaAlttp_ResolveSwordPartGrant(uint8 item) {
  if (!GbaAlttp_IsSwordPartGrantId(item))
    return item;
  int part = item - kSwordPartFirstId;
  if (!GrantSeamOpen())
    return GbaAlttp_SwordPartPresentation();
  GbaSwordParts_Hold(part);
  return GbaSwordReceipt_HoldUp(part);
}
