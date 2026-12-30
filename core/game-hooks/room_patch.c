/* @layer core-game-hooks @kind native */
// Room patches (issue 68): a pack redraws one door place of a room as another door type, such as the
// wide doorway at the bottom of the sanctuary. The patch is a picture and nothing else.
//
// The game keeps a room twice: as a tilemap in WRAM, which its collision, doors and exits are read
// from, and as the copy of that tilemap in video memory, which is what the player sees. The copy is
// made a quarter at a time through one upload buffer. This file changes the buffer only: when a
// quarter of a patched room is about to be uploaded, the patch's doors are drawn into the WRAM
// tilemap by the game's own door routine, the quarter is read back, and all of WRAM is put back as it
// was. So the tilemap, the door slots, the exit list and the collision table never hold the patch,
// and a rebuilt room grid (WasmBuildRoomAttrGrid) is the original one. The upload buffer itself is
// WRAM that nothing but the upload reads.
//
// Limits: a piece shows on the main layer only, and it shows from the next time the room is drawn.
// A save state keeps the picture it was made with until then.
//
// Gate: kRoomPatch_Gate in kRam_Features4, off by default, stripped by Vanilla Safe. With the gate
// clear or no table loaded the hook returns at its first line.
#include "game_hooks_internal.h"
#include "session_marks.h"
#include "gba_alttp.h"
#include "room_patch.h"

enum {
  kPieceBytes = 6,
  kMaxPieces = 64,
  kSide_South = 1,
  kPositions = 12,
  kQuarterCells = 32,
  kRooms = 0x128,
  kRowCells = 64,
};

typedef struct RoomPatchPiece {
  uint16 room;
  uint8 side;
  uint8 position;
  uint8 door_type;
} RoomPatchPiece;

static RoomPatchPiece s_pieces[kMaxPieces];
static int s_count;
static int s_uploads;
static uint8 s_ram_backup[sizeof(g_ram)];
static uint16 s_quarter[kQuarterCells * kQuarterCells];

// The door types the south routine draws without a door slot of its own kind being needed elsewhere:
// every even type of the game's list but the one whose south routine is a stub.
static bool TypeDrawable(uint8 type) {
  return !(type & 1) && type <= kDoorType_ShutterTrapDL && type != kDoorType_EntranceDoor;
}

static bool PieceValid(const RoomPatchPiece *p) {
  return p->room < kRooms && p->side == kSide_South && p->position < kPositions && TypeDrawable(p->door_type);
}

static bool RoomHasPiece(uint16 room) {
  for (int i = 0; i < s_count; i++)
    if (s_pieces[i].room == room) return true;
  return false;
}

static void DrawPieces(uint16 room) {
  Dungeon_PrepDoorDrawLayer();
  for (int i = 0; i < s_count; i++) {
    if (s_pieces[i].room != room) continue;
    dung_cur_door_idx = 0;
    RoomDraw_Door_South(s_pieces[i].door_type, s_pieces[i].position);
  }
}

void GameHook_RoomPatchUpload(uint16 quarter_cell) {
  if (!(enhanced_features4 & kRoomPatch_Gate) || s_count == 0) return;
  if (GbaAlttp_IsBankRoom(dungeon_room_index) || !RoomHasPiece(dungeon_room_index)) return;
  memcpy(s_ram_backup, g_ram, sizeof(g_ram));
  SessionMarks_Keep();
  DrawPieces(dungeon_room_index);
  for (int row = 0; row < kQuarterCells; row++)
    memcpy(&s_quarter[row * kQuarterCells], &dung_bg2[quarter_cell + row * kRowCells], kQuarterCells * sizeof(uint16));
  memcpy(g_ram, s_ram_backup, sizeof(g_ram));
  SessionMarks_PutBack();
  memcpy(&uvram_screen, s_quarter, sizeof(s_quarter));
  s_uploads++;
}

EMSCRIPTEN_KEEPALIVE
void WasmClearRoomPatches(void) {
  s_count = 0;
}

// Loads the patch list: |len| bytes, six per piece: room (two bytes, low first), side (1 south),
// door position (0 to 11), door type, one spare byte. Returns 1 when taken. A list with a piece the
// door routine cannot draw is refused whole and leaves no patch loaded.
EMSCRIPTEN_KEEPALIVE
int WasmSetRoomPatches(const uint8 *bytes, int len) {
  s_count = 0;
  if (bytes == NULL || len <= 0 || len % kPieceBytes != 0 || len / kPieceBytes > kMaxPieces) return 0;
  int count = len / kPieceBytes;
  for (int i = 0; i < count; i++) {
    const uint8 *b = bytes + i * kPieceBytes;
    RoomPatchPiece p = {(uint16)(b[0] | b[1] << 8), b[2], b[3], b[4]};
    if (!PieceValid(&p)) return 0;
    s_pieces[i] = p;
  }
  s_count = count;
  return 1;
}

// For a test that follows a pack: 0 the pieces loaded, 1 the quarters uploaded with a patch since the
// core started, 2 whether the gate is open in WRAM, 3 whether the room in play has a piece.
// -1 without Developer Tools.
EMSCRIPTEN_KEEPALIVE
int WasmProbeRoomPatch(int what) {
  if (!(g_wanted_gate_words[0] & kFeatures0_DeveloperTools)) return -1;
  switch (what) {
    case 0: return s_count;
    case 1: return s_uploads;
    case 2: return (enhanced_features4 & kRoomPatch_Gate) != 0;
    case 3: return RoomHasPiece(dungeon_room_index);
  }
  return -1;
}
