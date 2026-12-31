/* @layer core-game-hooks @kind native */
// Play together, level 1: how this player looks right now (other_players_pose.c), and other players drawn
// into the picture from what their games report (other_players.c and its files). It only draws: no WRAM, no
// VRAM, no OAM and nothing in the save block changes. With the switch off nothing is read and nothing runs.
#ifndef GAME_HOOKS_OTHER_PLAYERS_H
#define GAME_HOOKS_OTHER_PLAYERS_H

#include "src/types.h"
#include "snes/ppu.h"

enum {
  kOtherPlayers_Max = 7,
  kPose_Version = 1,
  kPose_Entries = 12,
  kPose_Tiles = 8,
  kPose_Bytes = 100,
  // The flags byte of a pose.
  kPoseFlag_Drawn = 1,
  kPoseFlag_Indoors = 2,
  kPoseFlag_Firm = 4,    // standing in a loaded place, in normal play
  kPoseFlag_Busy = 8,    // a menu, a text box or a map is open
  kPoseFlag_Swapped = 16,  // the room swaps the player's palette rows for its see-through layer
  kPoseFlag_InFront = 32,  // falling: drawn before every other sprite
  kPoseFlag_BareGear = 64,  // swapped, but the game left the colors of sword and shield in the other row
};

// One entry of a finished drawing: its place from the player's, and the OAM words' own fields.
typedef struct PoseEntry {
  int8 dx;
  int16 dy;  // nine bits: the shadow of somebody falling lies most of a screen below
  uint8 tile;
  uint8 attr;   // flips, priority and palette row, as the OAM entry has them; bit 0 is unused
  uint8 large;  // 16x16 instead of 8x8
} PoseEntry;

// A pose. The packed block has these fields in this order, little endian, without gaps.
typedef struct PlayerPose {
  uint8 version, flags, module, submodule;
  uint16 room, area, entrance;
  uint16 x, y, z;
  uint8 floor, facing;
  uint8 sword, shield, outfit, gloves;
  uint8 count, palace;  // the palace a room belongs to, 0xff for a house or a cave
  // Where the streamed tiles come from: four places in the player sheet (upper body, lower body, two
  // small pieces), then the sword's and the shield's place in their sheets, then two item tiles in WRAM.
  uint16 tiles[kPose_Tiles];
  PoseEntry entries[kPose_Entries];
} PlayerPose;

// The camera and the OAM place of this player's own entries in the last game frame.
typedef struct OwnPlayer {
  bool drawn;  // the game drew this player, so the scene is on screen
  uint16 camera_x, camera_y, x, y;
  uint8 slot, floor;
} OwnPlayer;

bool OtherPlayers_IsOpen(void);
OwnPlayer OtherPlayers_Own(void);
void OtherPlayers_Clear(void);
// While on, a drawing of the player is no frame of the game: a menu asks for a picture of him (hero_pose.c).
void OtherPlayers_Rest(bool on);

void Pose_Pack(const PlayerPose *pose, uint8 *out);
// Reads a packed block and checks every field. False, with |pose| unset, for a block that fails.
bool Pose_Unpack(const uint8 *in, PlayerPose *pose);

// ── Pixels and colors of another player (other_players_sheets.c, other_players_palette.c) ──
bool OtherSheets_Set(int player, const uint8 *zspr, size_t len);
void OtherSheets_Clear(int player);
// The sheet's fifteen colors for |outfit| and its color for |gloves| (1 or 2), or the game's own.
const uint16 *OtherSheets_Outfit(int player, int outfit);
uint16 OtherSheets_Gloves(int player, int gloves);
// Tile |chr| of the first sprite page as |player| has it: sixteen words laid out like VRAM.
const uint16 *OtherSheets_Tile(const Ppu *ppu, int player, const PlayerPose *pose, int chr);
// The sixteen colors sprite row |row| has for |player| on screen right now.
const uint16 *OtherPalette_Row(const Ppu *ppu, int player, const PlayerPose *pose, int row);
void OtherPalette_FrameBegin(void);

// ── Drawing (other_players_line.c) ──
typedef struct OtherSprite {
  int16 x, y;
  uint8 size;  // 0 once the light picture took the oval away (light_scene_cast.c)
  uint8 player, tile;
  int16 height;
  bool flip_x, flip_y;
  PpuZbufType z;
  const uint16 *cells[4];
  const uint16 *colors;
} OtherSprite;

// A finished square picture, one color number a pixel, 0 for clear: the smoke (fluid/smoke.h). A pixel with the
// bit kSmoke_Over shows over everything of the ground layers.
typedef struct OtherPicture {
  int16 x, y;
  uint8 side;
  PpuZbufType z;
  const uint8 *pixels;
  const uint16 *colors;
} OtherPicture;

// Sprites |from|..|to| of the list, or a picture where |picture| has pixels, drawn just before OAM word |at|.
typedef struct OtherRange {
  int at, from, to;
  uint8 step;  // what happens to the pictures drawn so far: nothing, lifted off the line, laid back
  OtherPicture picture;
} OtherRange;

void OtherLine_Begin(void);
OtherSprite *OtherLine_Add(void);
int OtherLine_Count(void);
OtherSprite *OtherLine_All(void);
void OtherLine_Range(int at, int from, int to);
void OtherLine_Picture(int at, const OtherPicture *picture);
// The |words| OAM words from |at| stand in front of every picture, wherever those are drawn.
void OtherLine_KeepInFront(int at, int words);

// ── Call sites ──
// LinkOam_Main built its entries around screen column |x|, of which it keeps the low byte.
void GameHook_PlayerDrawn(uint8 x);
// NMI_DoUpdates is about to copy OAM; |tiles| when it also streams the player's tiles.
void GameHook_PlayerUploaded(bool tiles);
// Before a frame is drawn (ZeldaDrawPpuFrame): lays out the other players for the lines to come.
void GameHook_OtherPlayersHandOver(Ppu *ppu);

// True when the frame being drawn holds another player.
extern bool g_other_players_in_frame;
// True when the line just evaluated holds one; the colors below are then valid for it.
extern bool g_other_players_on_line;
// Per column of the line, the color of another player's pixel with bit 15 set, or 0.
extern uint16 g_other_players_color[kPpuXPixels];
// Draws the players due before OAM word |at| on |line|. Returns the word to stop at next, 0 for none.
int GameHook_OtherPlayersLine(Ppu *ppu, int line, int at);

#endif  // GAME_HOOKS_OTHER_PLAYERS_H
