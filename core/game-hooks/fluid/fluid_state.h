/* @layer core-game-hooks @kind native */
// What the files of this folder share. Included after game_hooks_internal.h.
#ifndef FLUID_STATE_H
#define FLUID_STATE_H

#include "fluid_world.h"
#include "smoke.h"

enum { kFluid_AreaPixels = 512,
       kFluid_WorldPixels = 4096,
       kFluid_FeetX = 8,
       kFluid_FeetY = 16,
       kFluid_Sprites = 16,
       kFluid_OutdoorBlocks = 0x1000,
       kFluid_RoomPlace = 0x1000,
       kFluid_Cuts = 128,
       kFluid_TwoCrossings = 103 };  // frames a way over a border and back takes in the original

typedef struct {
  int x, y, w, h;
} FluidRect;

static inline int FluidMin(int a, int b) { return a < b ? a : b; }
static inline int FluidMax(int a, int b) { return a > b ? a : b; }

// What each part keeps between two frames belongs to one run of the game. All of it goes when another begins.
void Fluid_BorderForget(void);
void Fluid_LeftForget(void);
void Fluid_ReturnForget(void);
void Fluid_CoverForget(void);
void Fluid_StairsForget(void);
void Fluid_PlacesForget(void);
void Fluid_RoomForget(void);
void Fluid_ViewForget(void);
void Fluid_SightForget(void);
void Fluid_SoundForget(void);
void Fluid_BirdForget(void);

// fluid_lock.c
void Fluid_RestingPlace(int *x, int *y);
void Fluid_LockToPicture(int *left, int *right, int *top, int *bottom);

// fluid_border.c
bool Fluid_BorderBegins(void);
void Fluid_BorderCrossed(void);

// fluid_world.c
void Fluid_AskHostToKeep(int place);  // before anything of the place changes
FluidRect Fluid_AreaRect(int head);
uint16 Fluid_PlaceNow(void);      // an area by its number, a room by its number and kFluid_RoomPlace
int Fluid_AreaNow(void);         // head of the loaded area without its world bit
int Fluid_AreaAt(int x, int y);  // head of the area that holds a point of the world, -1 outside the map
bool Fluid_OutdoorsInPlay(void);
bool Fluid_IsHidden(void);       // true while the frames of a change run between two pictures
void Fluid_RunHidden(bool (*is_done)(void), int most);  // frames of the game between two pictures
void Fluid_Arrived(void);                              // tells the host that another place is in play
uint32 Fluid_ShownFrames(void);  // frames of the game a player has seen
void Fluid_PassFrames(int frames);  // the sleeping copy's part of them

// fluid_bounds.c
void Fluid_KeepInBounds(int feet_x, int feet_y, int *x, int *y);  // moves the view off what must not be seen from there

// fluid_view.c
bool Fluid_BorderIsOpen(int from, int to);
void Fluid_ViewPlace(int *x, int *y);  // top left corner of the 256 x 224 picture in the world: the player's own view, or the game's
void Fluid_ViewHold(void);
void Fluid_ViewSet(int x, int y);
bool Fluid_MovesView(void);
bool Fluid_ViewIsKnown(void);
void Fluid_ViewFollow(void);
void Fluid_ViewGlide(int from_x, int from_y, float share);  // from a corner to where the game's camera stands
void Fluid_ViewArrived(void);       // a change ran here, the view knows the new place
void Fluid_ViewMove(int x, int y);  // the picture stays, the world under it is another one

// fluid_sleep.c
bool Fluid_IsSleeping(void);
bool Fluid_IsLeftPlace(void);       // the copy keeps the place the player has left
void Fluid_SleepOnTheWay(bool on);  // the copy is loading a place, nothing of the fluid world acts in it
void Fluid_SleepAhead(void);        // it stands there as loaded

// fluid_left.c: what stood where when the player left a place, and the walk home of what lived there
typedef struct {
  uint16 block;  // its starting place outdoors in the game's own numbers, its number in the room indoors
  uint16 x, y, home_x, home_y;
  uint8 type, health, facing, head_dir, pose, height, z_vel;
} FluidLeftSprite;

// Ground that is changed for a while: one block of an area, or the four tiles of a pot, in the order of the room.
typedef struct {
  uint16 at, cut[4], whole[4];
  uint8 cut_kind[4], whole_kind[4];
} FluidCut;

typedef struct {
  bool known;
  uint16 place, next_room;  // direct indoor doorway destination, or zero
  uint32 left_at, settles_at;  // from |settles_at| on everything is as the game loads it
  int count, cut_count, drop_count;
  FluidLeftSprite sprites[kFluid_Sprites];
  uint8 was_there[0x200];
  FluidCut cuts[kFluid_Cuts];
  uint16 drop_x[kFluid_Sprites], drop_y[kFluid_Sprites];  // what lay on the ground for a while only
} FluidLeftPlace;

void Fluid_NoteLeaving(uint16 place);
FluidLeftPlace *Fluid_LeftPlace(uint16 place);
uint16 Fluid_BlockOf(int k);  // 0xffff for what does not belong to the place
bool Fluid_WalkHome(const FluidLeftSprite *s, int frames, int *x, int *y);  // true once it is home
bool Fluid_IsThing(int type);     // a trap or another thing that does not live: it goes on as the game loads it
bool Fluid_IsPassingDrop(int k);  // something to pick up that does not lie there for good

// fluid_return.c
void Fluid_NoteArrival(void);
void Fluid_ReturnFrame(void);
void Fluid_SleepBegin(uint16 place);  // the sleeping copy: everything goes home, and what is missing comes back
bool Fluid_SleepFrame(void);          // true while its enemies are on their way
bool Fluid_IsAway(int k);             // not back yet: for the player it is not in the place

// fluid_ground.c
void Fluid_NoteWholeGround(void);  // right after the game has loaded a place
void Fluid_WatchGround(void);
void Fluid_NoteCuts(FluidLeftPlace *p);
void Fluid_RefreshCuts(FluidLeftPlace *p);  // after a new load: what is whole now, and what was changed for good
void Fluid_LayCut(const FluidCut *cut, bool is_whole);
bool Fluid_CutIsNear(const FluidCut *cut);
void Fluid_CutCorner(const FluidCut *cut, int *x, int *y);

// fluid_regrow.c
void Fluid_RegrowBegin(const FluidLeftPlace *p, bool is_whole_now);
bool Fluid_RegrowFrame(const FluidLeftPlace *p);

// fluid_body.c
typedef struct {
  uint16 x, y;  // the middle of the feet
  uint8 width, height;
} FluidBody;

FluidBody Fluid_UsualBody(int x, int y);      // for a sprite at |x|, |y| that has not drawn yet
FluidBody Fluid_DrawnBody(int k, bool hide);  // right after sprite |k| has drawn; |hide| takes the drawing back
int Fluid_Puff(int kind, int floor, const FluidBody *body);

// fluid_cover.c
enum { kFluidCover_Opens,
       kFluidCover_Waves };
typedef struct {
  int x, y;           // the new place opens around this point of the world
  int delay, frames;  // how long the old one stays whole, and how long it takes to give way
  int zoom;           // by how many percent the old one grows (or shrinks) meanwhile
  int look;           // it opens around that point, or both waver and the old one goes over into the new
} FluidCover;

void Fluid_CoverStart(const FluidCover *cover);
bool Fluid_IsCovered(void);

// fluid_under.c
void Fluid_MarkFront(uint32 *line, const uint16 *shown);  // in a sleeping copy, for GameHook_FluidFront

// fluid_door.c
bool Fluid_DoorBegins(void);
bool Fluid_RunDoor(int *shift_x, int *shift_y);

// fluid_room.c
bool Fluid_RoomBegins(void);
void Fluid_RunRoom(int *shift_x, int *shift_y);
int Fluid_WalkedFrom(void);  // the side of the new room he came in by (kFluid_Right and so on)
bool Fluid_IsInWall(void);
bool Fluid_IsWalkingIn(void);

// fluid_bird.c
bool Fluid_IsFlying(void);
int Fluid_FlightShown(void);  // the part of the picture that is shown, 1 << 20 for all of it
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
bool Fluid_ClimbFrame(void);       // the true core's frame while he is on a spiral stair or falls
void Fluid_ClimbOnOldFloor(void);  // the same in the sleeping copy of the floor he comes from

// fluid_places.c
bool Fluid_PlaceBegins(void);
bool Fluid_RunPlace(int *shift_x, int *shift_y);
bool Fluid_HoldFrame(void);  // the beat before the new place shows: everything stands still

// fluid_player.c
enum { kFluid_PoseBytes = 0x50 };
typedef struct {
  uint8 bytes[kFluid_PoseBytes], floor;
} FluidPose;
void Fluid_KeepPose(FluidPose *pose);
void Fluid_DrawPose(const FluidPose *pose);  // draws the player as he stood then
void Fluid_HidePlayer(bool hidden);
void Fluid_RedrawPlayer(void);  // after his place was changed outside the game's own frame
void Fluid_RemovePlayer(void);  // out of the list the last frame drew

// fluid_room_view.c
bool Fluid_LayRoom(void);
void Fluid_NoteRoomView(void);     // each frame of play: what part of the room is shown
uint8 Fluid_DoorLayerChanges(void);
uint16 Fluid_PlaceBefore(void);    // where the last frame of play was
void Fluid_RestoreRoomView(void);  // as it was before the change of rooms began

// fluid_sound.c
void Fluid_SoundAfterChange(void);

#endif  // FLUID_STATE_H
