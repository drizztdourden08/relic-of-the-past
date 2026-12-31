/* @layer core-game-hooks @kind native */
#ifndef DEV_TELEPORT_H
#define DEV_TELEPORT_H

#include "src/types.h"

// Developer teleport for an automated tester: put Link on any screen at a chosen position
// and facing, through the game's own loaders. Every export is gated on the REQUESTED
// developer-tools bit, like WasmDevRunFrame, so a headless harness can call it before its
// first frame. Nothing here runs unless an export is called.

// Return codes of every WasmDev* teleport export. 0 is success, the rest say why not.
enum {
  kDevTp_Ok = 0,
  kDevTp_GateClosed = -1,       // developer tools are not requested
  kDevTp_NoGame = -2,           // title, file select, intro, credits: no game to move in
  kDevTp_DialogOrMenu = -3,     // a dialogue, the item menu or the map is open
  kDevTp_Transition = -4,       // a load or a scroll is under way: run WasmDevTeleportWait
  kDevTp_BadArgument = -5,      // screen, room, entrance or facing out of range
  kDevTp_InvalidPosition = -6,  // refused position; the result holds the nearest valid one
  kDevTp_LoadTimedOut = -7,     // the loader did not reach normal play inside the frame cap
  kDevTp_LinkDead = -8,         // Link has no health, or the death sequence is running
};

// Why a position was refused (result field `reason`).
enum {
  kDevTpReason_None = 0,
  kDevTpReason_OutOfBounds = 1,
  kDevTpReason_Wall = 2,        // solid tile, slope or door frame under the hitbox
  kDevTpReason_Pit = 3,
  kDevTpReason_DeepWater = 4,   // deep water without the Flippers
  kDevTpReason_Ledge = 5,
  kDevTpReason_Trigger = 6,     // stairs or a warp tile, which would start a transition
  kDevTpReason_ChestHidden = 7, // the room's tag has not shown the chest yet
  kDevTpReason_ChestOpened = 8, // the chest is already open
  kDevTpReason_ChestBlocked = 9,// no spot under the chest from which A reaches it is free
};

// Bits of the `flags` argument.
enum {
  kDevTpFlag_Force = 0x01,        // skip the position check
  kDevTpFlag_Reload = 0x02,       // load the screen again even when Link is already on it
  kDevTpFlag_KeepSprites = 0x04,  // outdoors: do not reload the area's sprites after the move
  kDevTpFlag_WorldLight = 0x10,   // rooms: set the light world before loading
  kDevTpFlag_WorldDark = 0x20,    // rooms: set the dark world before loading
  kDevTpFlag_LayerUpper = 0x40,   // rooms: put Link on the upper layer
  kDevTpFlag_LayerLower = 0x80,   // rooms: put Link on the lower layer
};

// Brings Link to an overworld screen through the exit loader (dev_teleport_overworld.c).
int WasmDevTeleportOverworld(int screen, int x, int y, int facing, int flags);
int WasmDevPlaceLink(int x, int y, int facing, int flags);

// The area Link stands in, in world pixels: its top-left corner and its size. A room is
// 512 by 512; an overworld area is one or four screens; a special area follows its own
// camera limits.
typedef struct {
  int ox, oy, w, h;
} DevArea;

// dev_teleport_state.c
bool DevTeleport_Gate(void);
int DevTeleport_PlayState(void);
int DevTeleport_Begin(void);
int DevTeleport_RunUntilPlay(int max_frames);
// The same for a load the teleport itself has started. Meanwhile DevTeleport_IsLoading says so, for what
// would stop the game on arrival (handheld/dungeon_card.c).
int DevTeleport_RunLoad(int max_frames);
bool DevTeleport_IsLoading(void);
void DevTeleport_CountFrame(void);
void DevTeleport_NoteRefusal(int reason, int suggest_x, int suggest_y);
int DevTeleport_Report(int code);
DevArea DevTeleport_Area(void);
int DevTeleport_LayerOf(int flags);

// dev_teleport_position.c
int DevTeleport_Validate(int rx, int ry, int layer, int *suggest_x, int *suggest_y);

// dev_teleport_place.c
int DevTeleport_Place(int rx, int ry, int facing, int flags);
int DevTeleport_PlaceOrSettle(int rx, int ry, int facing, int flags);
void DevTeleport_ApplyWorld(void);
void DevTeleport_LeaveRoom(void);

#endif // DEV_TELEPORT_H
