/* @layer core-game-hooks @kind native */
#include "gba_alttp_internal.h"
#include "enemies/boss_arenas.h"

#include "src/overlord.h"
#include "src/variables.h"

/**
 * Overlords in the rooms of the second cartridge's dungeon.
 *
 * The cartridge has one overlord the engine does not: a seventh falling floor path, which it
 * put at type 0x10 (routine table 0x08172978, one entry per type from 1). Every later type moved up by one, so
 * a cartridge room list numbers the engine's types 0x10 to 0x1A as 0x11 to 0x1B. The loader
 * turns a list type back into the engine's number and gives the added path the first number
 * past the engine's table, which only this file runs.
 *
 * The added path is the cartridge's routine at 0x080CCB58 with entry 6 of its tables: the
 * floor tile under the overlord falls, the overlord takes one step, and 16 frames later the
 * next tile falls. The first tile waits 160 frames (loader 0x080CB7FC), and no wait counts
 * down before the overlord has been on screen once.
 *
 * Nothing is kept outside the engine's own overlord memory, so a save state holds all of it.
 */
enum {
  kCartridgeAddedPath = 0x10,
  kAddedPath = 0x1b,
  kFirstWait = 160,
  kStepWait = 16,
  kDirections = 4,
  kPathXSteps = 0,
  kPathYSteps = kPathXSteps + kDirections,
  kPathDirections = kPathYSteps + kDirections,
};

// Called with the type byte of a room list record that is an overlord. Returns it unchanged
// outside this dungeon and for every type the cartridge did not move. A boss a seed put into a room
// brings a list of the engine, with the engine's numbers.
uint8 GbaAlttp_RoomOverlordType(uint8 type) {
  if (type < kCartridgeAddedPath || !GbaAlttp_IsBankRoom(dungeon_room_index2) || GameHook_GuestIsHere())
    return type;
  return type == kCartridgeAddedPath ? kAddedPath : type - 1;
}

static uint16 OverlordX(int k) {
  return overlord_x_lo[k] | overlord_x_hi[k] << 8;
}

static uint16 OverlordY(int k) {
  return overlord_y_lo[k] | overlord_y_hi[k] << 8;
}

static bool AddedPath_WaitDone(int k) {
  if (!overlord_gen1[k] && !overlord_gen2[k] && !overlord_gen3[k])
    overlord_gen2[k] = kFirstWait;
  if (!overlord_gen2[k])
    return true;
  if (overlord_gen3[k]) {
    overlord_gen2[k]--;
    return false;
  }
  uint16 x = OverlordX(k) - BG2HOFS_copy2;
  uint16 y = OverlordY(k) - BG2VOFS_copy2;
  if (!((x | y) & 0xff00))
    overlord_gen3[k]++;
  return false;
}

static void AddedPath_Run(int k, MemBlk path) {
  if (!AddedPath_WaitDone(k))
    return;
  overlord_gen2[k] = kStepWait;
  SpawnFallingTile(k);
  size_t step = overlord_gen1[k]++;
  if (kPathDirections + step >= path.size) {
    overlord_type[k] = 0;
    return;
  }
  uint8 direction = path.ptr[kPathDirections + step] & (kDirections - 1);
  Overlord_SetX(k, OverlordX(k) + (int8)path.ptr[kPathXSteps + direction]);
  Overlord_SetY(k, OverlordY(k) + (int8)path.ptr[kPathYSteps + direction]);
}

// True means overlord k is not one of the engine's and its routine table must not be used.
// False for every engine type. The added path runs only in a room of this dungeon; anywhere
// else an overlord with its number is removed.
bool GbaAlttp_RunRoomOverlord(int k) {
  if (overlord_type[k] < kAddedPath)
    return false;
  MemBlk path = GbaAlttpAsset(kGbaAssetFallingPath);
  bool runs = overlord_type[k] == kAddedPath && player_is_indoors && GbaAlttp_IsBankRoom(dungeon_room_index2) && path.size > kPathDirections;
  if (runs)
    AddedPath_Run(k, path);
  else
    overlord_type[k] = 0;
  return true;
}
