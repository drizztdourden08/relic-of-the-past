/* @layer core-game-hooks @kind native */
// A partner's openings outdoors, in the area this player stands in.
//
// The game keeps an opened entrance as a flag and draws it when it loads the area. Here the flag arrives while
// the area is loaded, so the same overlay is laid over its map and the changed cells go to the picture memory.
// Only the cells around the camera are sent: the rest of that memory holds other cells, and scrolling fills it
// from the map anyway.
//
// A way hidden under a bush or a rock (a hole, a warp) has no flag at all; the game forgets it when the player
// leaves. The host keeps those for everybody, so they are named here by their number in the area's own list.
#include "game_hooks_internal.h"
#include "shared_progress.h"
#include "session_marks.h"
#include "src/assets.h"
#include "src/overworld.h"

enum {
  kAreas = 0x80,
  kCells = 0x1000,
  kSecretBytes = 3,
  kSecrets = 16,
  kSecret_Hole = 0x80,
  kSecret_Warp = 0x82,
  kSecret_BombDoor = 0x86,
  kCell_Hole = 0xdcc,
  kCell_Warp = 0x212,
  kFlag_Overlay = 0x20,
  kFlag_BombDoor = 0x02,
  kBombDoor = 0xdb4,
  kCellsAFrame = 16,
  kAround = 64,  // pixels beyond the screen that are sent too
  kScreenWidth = 256,
  kScreenHeight = 224,
  kSound_Opening = 27,
};

// The areas past the dark world's lake have no overlay, and the game stops when it is told to draw one.
static const uint8 kNoOverlay[] = {0x72, 0x73, 0x74, 0x75, 0x76, 0x7a, 0x7c, 0x7d, 0x7e, 0x7f};

static uint16 s_before[kCells];
static SESSION_MARK int s_next = kCells;  // the first cell not looked at yet
static uint16 s_area;

uint16 SharedArea_Loaded(void) {
  bool outdoors = !player_is_indoors && main_module_index == MODULE_OVERWORLD && overworld_screen_index < kAreas;
  return outdoors ? overworld_screen_index : kShared_NoPlace;
}

static uint8 KindOf(const uint8 *entry) { return entry[2]; }
static int CellOf(const uint8 *entry) { return (WORD(*entry) & 0x7fff) >> 1; }

// The cell under hidden way |number| of the loaded area, and in |out| what it becomes. -1 past the last one.
static int SecretCell(int number, uint16 *out) {
  const uint8 *entry = kOverworldSecrets + kOverworldSecrets_Offs[overworld_screen_index];
  for (; WORD(*entry) != 0xffff; entry += kSecretBytes) {
    if (KindOf(entry) != kSecret_Hole && KindOf(entry) != kSecret_Warp) continue;
    if (number-- > 0) continue;
    *out = KindOf(entry) == kSecret_Hole ? kCell_Hole : kCell_Warp;
    return CellOf(entry);
  }
  return -1;
}

// The door of |area| that a bomb opens, two cells wide. -1 for none.
static int BombDoorCell(int area) {
  const uint8 *entry = kOverworldSecrets + kOverworldSecrets_Offs[area];
  for (; WORD(*entry) != 0xffff; entry += kSecretBytes)
    if (KindOf(entry) == kSecret_BombDoor) return CellOf(entry);
  return -1;
}

uint8 SharedArea_KnownFlags(int area) {
  uint8 known = BombDoorCell(area) < 0 ? 0xff & ~kFlag_BombDoor : 0xff;
  for (int i = 0; i < countof(kNoOverlay); i++)
    if (kNoOverlay[i] == area) known &= ~kFlag_Overlay;
  return known;
}

uint16 SharedArea_Secrets(void) {
  if (SharedArea_Loaded() == kShared_NoPlace) return 0;
  uint16 bits = 0, becomes;
  for (int i = 0, cell; i < kSecrets && (cell = SecretCell(i, &becomes)) >= 0; i++)
    if (dung_bg2[cell] == becomes) bits |= (uint16)(1 << i);
  return bits;
}

// Before a change of the map: what the cells hold now.
static void Watch(void) {
  if (s_next == kCells || s_area != overworld_screen_index) memcpy(s_before, dung_bg2, sizeof(s_before));
  s_area = overworld_screen_index;
  s_next = 0;
  sound_effect_2 = kSound_Opening;
}

void SharedArea_OpenSecrets(int area, uint16 bits) {
  bits &= ~SharedArea_Secrets();
  if (area != SharedArea_Loaded() || bits == 0) return;
  Watch();
  uint16 becomes;
  for (int i = 0, cell; i < kSecrets && (cell = SecretCell(i, &becomes)) >= 0; i++) {
    if (!(bits & (1 << i))) continue;
    dung_bg2[cell] = becomes;
    Overworld_Memorize_Map16_Change((uint16)(cell * 2), becomes);
  }
}

void SharedArea_Flags(uint8 added) {
  if (!(added & (kFlag_Overlay | kFlag_BombDoor))) return;
  Watch();
  if (added & kFlag_Overlay) Overworld_LoadEventOverlay();
  int cell = added & kFlag_BombDoor ? BombDoorCell(overworld_screen_index) : -1;
  if (cell < 0) return;
  dung_bg2[cell] = kBombDoor;
  dung_bg2[cell + 1] = kBombDoor + 1;
}

static bool IsNear(int cell) {
  int x = ((overworld_offset_base_x << 3) + (cell & 63) * 16) - BG2HOFS_copy2;
  int y = (overworld_offset_base_y + (cell >> 6) * 16) - BG2VOFS_copy2;
  return x > -kAround && x < kScreenWidth + kAround && y > -kAround && y < kScreenHeight + kAround;
}

void SharedArea_FrameEnd(void) {
  if (s_next == kCells) return;
  if (SharedArea_Loaded() != s_area) {
    s_next = kCells;
    return;
  }
  if (!SharedProgress_Quiet() || nmi_load_bg_from_vram || nmi_disable_core_updates) return;
  for (int sent = 0; s_next < kCells && sent < kCellsAFrame; s_next++) {
    if (dung_bg2[s_next] == s_before[s_next] || !IsNear(s_next)) continue;
    Overworld_DrawMap16((uint16)(s_next * 2), dung_bg2[s_next]);
    nmi_load_bg_from_vram = 1;
    sent++;
  }
}
