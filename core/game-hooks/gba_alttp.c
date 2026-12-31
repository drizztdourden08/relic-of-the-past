/* @layer core-game-hooks @kind native */
#include "gba_alttp_internal.h"
#include "handheld/bee_shop.h"
#include "mods/missing_room.h"

#include <string.h>
#include <emscripten.h>

#include "src/variables.h"
#include "src/zelda_rtl.h"

const uint8 *g_gba_alttp_asset_ptrs[kGbaAlttpAssetCount];
uint32 g_gba_alttp_asset_sizes[kGbaAlttpAssetCount];

// Opt-in, so a build that never pushes the setting behaves exactly like the base game.
static bool g_extra_dungeon_enabled;
static const uint16 kNoDoors[] = {0xffff};

// Set when the host turns the dungeon off while the player is inside. Its rooms come from here only, so
// the next door would lead into a room of the original game. It goes off once he is out.
static bool g_off_waits;

void GbaAlttp_SetExtraDungeonEnabled(bool enabled) {
  g_off_waits = !enabled && GbaAlttp_IsPalaceActive();
  if (!g_off_waits) g_extra_dungeon_enabled = enabled;
}

void GbaAlttp_SettleExtraDungeon(void) {
  if (!g_off_waits || GbaAlttp_IsPalaceActive()) return;
  g_off_waits = g_extra_dungeon_enabled = false;
}

bool GbaAlttp_IsExtraDungeonEnabled(void) {
  return g_extra_dungeon_enabled;
}

// Whether the optional extra dungeon is offered. Separate from whether its data is loaded: a
// player can own the second cartridge and still want an untouched overworld, so this gates the
// entrance, not the asset container. Opt-in, so a host that never calls it leaves the world
// exactly as the base game.
EMSCRIPTEN_KEEPALIVE
void WasmSetExtraDungeonEnabled(int enabled) {
  GbaAlttp_SetExtraDungeonEnabled(enabled != 0);
}

EMSCRIPTEN_KEEPALIVE
int WasmGetExtraDungeonAvailable(void) {
  return GbaAlttp_IsAvailable() ? 1 : 0;
}

MemBlk GbaAlttpAsset(int index) {
  return (MemBlk){g_gba_alttp_asset_ptrs[index], g_gba_alttp_asset_sizes[index]};
}

int GbaAlttpFindRoom(uint16 room) {
  const uint16 *ids = (const uint16 *)g_gba_alttp_asset_ptrs[kGbaAssetRoomIds];
  size_t count = g_gba_alttp_asset_sizes[kGbaAssetRoomIds] / sizeof(uint16);
  for (size_t i = 0; i < count; i++) {
    if (ids[i] == room)
      return (int)i;
  }
  return -1;
}

bool GbaAlttp_IsAvailable(void) {
  return g_gba_alttp_asset_ptrs[kGbaAssetRoomIds] != NULL;
}

// Derived from the room, not from a lifecycle flag: the engine enters and leaves through
// its own entrance and exit tables now, so there is no longer a moment we own in which to
// set or clear one, and a stale flag was a bug waiting to happen.
bool GbaAlttp_IsPalaceRoom(uint16 room) {
  return GbaAlttp_IsAvailable() && g_extra_dungeon_enabled && GbaAlttpFindRoom(room) >= 0;
}

// Indoors matters as much as the room id: leaving does not clear dungeon_room_index, so a
// room-only test stays true out on the overworld and the graphics/palette hooks re-upload
// the dungeon's tiles over the overworld ones.
bool GbaAlttp_IsPalaceActive(void) {
  return player_is_indoors && GbaAlttp_IsPalaceRoom(dungeon_room_index);
}

/**
 * The gate for every behavioural difference the room bank introduces.
 *
 * All three conditions matter: the supplement must be present, the profile's setting must be
 * on, and the id must be in the bank. Vanilla behaviour is preserved bit-exactly whenever any
 * of them is false, including the overflow quirks the glitch community relies on, so a profile without the dungeon can never observe a difference, glitched states
 * included.
 */
bool GbaAlttp_IsBankRoom(uint16 room) {
  enum { kBankFirstRoom = 0x200,
         kBankEndRoom = 0x300 };
  return GbaAlttp_IsAvailable() && g_extra_dungeon_enabled && room >= kBankFirstRoom && room < kBankEndRoom;
}

static const uint8 kVoidRoomHeader[14];

const uint8 *GbaAlttp_GetRoomHeader(uint16 room) {
  if (!GbaAlttp_IsBankRoom(room))
    return MissingRoom_Header(room);
  int index = GbaAlttpFindRoom(room);
  if (index >= 0)
    return FindIndexInMemblk(GbaAlttpAsset(kGbaAssetRoomHeaders), index).ptr;
  return kVoidRoomHeader;
}

/**
 * The doors that REGISTER, as opposed to the doors that draw.
 *
 * The room stream carries every recovered door record, because their art is part of the baked
 * map; this table is the subset whose destinations were verified to stay inside the dungeon,
 * and it is what the engine's attribute pass reads. A drawn-but-unregistered door stays
 * sealed. Verified against original hardware room by room; when a sealed door turns out to
 * work on the cartridge, it moves into this list as data.
 */
const uint16 *GbaAlttp_GetRoomDoors(uint16 room) {
  if (!GbaAlttp_IsBankRoom(room))
    return MissingRoom_Doors(room);
  int index = GbaAlttpFindRoom(room);
  if (index < 0)
    return kNoDoors;
  MemBlk doors = FindIndexInMemblk(GbaAlttpAsset(kGbaAssetRoomDoors), (size_t)index);
  return doors.size >= sizeof(uint16) ? (const uint16 *)doors.ptr : kNoDoors;
}

/**
 * This dungeon's enemy spawn list, in the engine's own format.
 *
 * The port stores spawns exactly as the base game does (a sort byte, three-byte records, a
 * terminator), so this is a pointer swap, not a conversion. NULL for any other room, which is
 * what makes the caller fall through to the base table.
 */
static const uint8 kNoSprites[] = {0x00, 0xff};
static const uint8 kNoSecrets[] = {0xff, 0xff};

const uint8 *GbaAlttp_GetRoomSprites(uint16 room) {
  if (!GbaAlttp_IsBankRoom(room)) {
    const uint8 *own = BeeShop_Sprites(room);
    if (own == NULL) own = MissingRoom_Sprites(room);
    return own != NULL ? own : GbaAlttpQuestRoomSprites(room);
  }
  int index = GbaAlttpFindRoom(room);
  return index >= 0 ? FindIndexInMemblk(GbaAlttpAsset(kGbaAssetRoomEntities), index).ptr : kNoSprites;
}

/** This dungeon's secret/pot-drop list. Native format too, so also a pointer swap. */
const uint8 *GbaAlttp_GetRoomSecrets(uint16 room) {
  if (!GbaAlttp_IsBankRoom(room))
    return BeeShop_Secrets(room) != NULL ? BeeShop_Secrets(room) : MissingRoom_Secrets(room);
  int index = GbaAlttpFindRoom(room);
  return index >= 0 ? FindIndexInMemblk(GbaAlttpAsset(kGbaAssetRoomSecrets), index).ptr : kNoSecrets;
}
