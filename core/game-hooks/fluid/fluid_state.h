/* @layer core-game-hooks @kind native */
// What the files of this folder share. Included after game_hooks_internal.h.
#ifndef FLUID_STATE_H
#define FLUID_STATE_H

#include "fluid_world.h"

enum { kFluid_AreaPixels = 512, kFluid_WorldPixels = 4096, kFluid_FeetX = 8, kFluid_FeetY = 16, kFluid_Sprites = 16,
       kFluid_OutdoorBlocks = 0x1000, kFluid_RoomPlace = 0x1000 };

typedef struct {
  int x, y, w, h;
} FluidRect;

static inline int FluidMin(int a, int b) { return a < b ? a : b; }
static inline int FluidMax(int a, int b) { return a > b ? a : b; }

// fluid_world.c
FluidRect Fluid_AreaRect(int head);
uint16 Fluid_PlaceNow(void);      // an area by its number, a room by its number and kFluid_RoomPlace
int Fluid_AreaNow(void);         // head of the loaded area without its world bit
int Fluid_AreaAt(int x, int y);  // head of the area that holds a point of the world, -1 outside the map
bool Fluid_OutdoorsInPlay(void);
bool Fluid_IsHidden(void);       // true while the frames of a change run between two pictures
void Fluid_RunHidden(bool (*is_done)(void), int most);  // frames of the game between two pictures
void Fluid_Arrived(void);                              // tells the host that another place is in play
uint32 Fluid_ShownFrames(void);  // frames of the game a player has seen

// fluid_view.c
bool Fluid_BorderIsOpen(int from, int to);
void Fluid_ViewPlace(int *x, int *y);  // top left corner of the 256 x 224 picture in the world
void Fluid_ViewSet(int x, int y);
bool Fluid_MovesView(void);
bool Fluid_ViewIsKnown(void);
void Fluid_ViewFollow(void);
void Fluid_ViewGlide(int from_x, int from_y, float share);  // from a corner to where the game's camera stands
void Fluid_ViewMove(int x, int y);  // the picture stays, the world under it is another one

// fluid_sleep.c
bool Fluid_IsSleeping(void);

// fluid_left.c: what stood where when the player left a place, and the walk home of what lived there
typedef struct {
  uint16 block;  // its starting place in the game's own numbers
  uint16 x, y;   // where it was
  uint8 type;
} FluidLeftSprite;

typedef struct {
  bool known;
  uint16 place;
  uint32 left_at;
  int count, cut_count;
  FluidLeftSprite sprites[kFluid_Sprites];
  uint8 was_there[0x200];
  uint16 cut_pos[128], cut_word[128];
} FluidLeftPlace;

void Fluid_NoteLeaving(uint16 place);
FluidLeftPlace *Fluid_LeftPlace(uint16 place);
void Fluid_HomeOf(uint16 block, int *x, int *y);
bool Fluid_WalkHome(const FluidLeftSprite *s, int frames, int *x, int *y);  // true once it is home

// fluid_return.c
void Fluid_NoteArrival(uint16 place);
void Fluid_ReturnFrame(void);

// fluid_cover.c
typedef struct {
  int x, y;           // the new place opens around this point of the world
  int delay, frames;  // how long the old one stays whole, and how long it takes to give way
  int zoom;           // by how many percent the old one grows (or shrinks) meanwhile
} FluidCover;

void Fluid_CoverStart(const FluidCover *cover);
bool Fluid_IsCovered(void);

// fluid_door.c
bool Fluid_DoorBegins(void);
bool Fluid_RunDoor(int *shift_x, int *shift_y);

// fluid_room.c
bool Fluid_RoomBegins(void);
void Fluid_RunRoom(int *shift_x, int *shift_y);
bool Fluid_IsWalkingIn(void);

// fluid_bird.c
bool Fluid_IsFlying(void);
int Fluid_FlightShown(void);  // the part of the picture that is shown, 256 for all of it
int Fluid_FlightCloud(void);  // 0 to 256
int Fluid_FlightAt(void);     // the entry of the way
void Fluid_BirdFrame(void);
void Fluid_BirdForget(void);  // in a copy made in the air

// core/wasm-build/emscripten_view.c
void Fluid_ShrinkView(void);  // the view of play again, after the flight

// fluid_stairs.c
bool Fluid_StairsBegin(void);
bool Fluid_RunStairs(int *shift_x, int *shift_y);
bool Fluid_IsClimbing(void);
bool Fluid_ClimbFrame(void);     // the true core's frame while the player is on the stairs
void Fluid_ClimbOnOldFloor(void);  // the same in the sleeping copy of the floor he comes from

// fluid_player.c
enum { kFluid_PoseBytes = 0x50 };
typedef struct {
  uint8 bytes[kFluid_PoseBytes], floor;
} FluidPose;
void Fluid_KeepPose(FluidPose *pose);
void Fluid_DrawPose(const FluidPose *pose);  // draws the player as he stood then
void Fluid_HidePlayer(bool hidden);

// fluid_room_view.c
bool Fluid_LayRoom(void);
void Fluid_NoteRoomView(void);     // each frame of play: what part of the room is shown
void Fluid_RestoreRoomView(void);  // as it was before the change of rooms began

// fluid_sound.c
void Fluid_SoundAfterChange(void);

#endif  // FLUID_STATE_H
