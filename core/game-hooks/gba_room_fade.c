/* @layer core-game-hooks @kind native */
/**
 * The fade between two rooms of the second cartridge's dungeon.
 *
 * The engine takes the picture down to black before it scrolls to or from a room whose header has
 * the lights-out bit, and brings it back behind the door. The cartridge sets that bit on six rooms
 * of this dungeon, though only one of them is dark, so nearly every door here fades. The bit would
 * also make the engine darken the room, so the header carries it in a place of its own (the top
 * bit of byte 8, which the engine never reads).
 *
 * The engine fades when the room ahead or the room behind has the bit. Marking the room behind
 * alone asks for the fade and leaves the new room as bright as it is. The mark is written again
 * with every room header, so it never outlives the next door.
 */
#include "gba_alttp_internal.h"

#include "src/variables.h"

enum { kFadeByte = 8,
       kFadeFlag = 0x80 };

static bool RoomFades(uint16 room) {
  const uint8 *header = GbaAlttp_GetRoomHeader(room);
  return header != NULL && (header[kFadeByte] & kFadeFlag) != 0;
}

void GbaAlttp_FadeBetweenRooms(void) {
  if (GbaAlttp_IsBankRoom(dungeon_room_index))
    dung_want_lights_out_copy = RoomFades(dungeon_room_index) || RoomFades(GbaAlttp_RoomLeft());
}

/* Whether the way the player is on fades, from the load of the new room's header on. */
bool GbaAlttp_WayFades(void) {
  return GbaAlttp_IsBakedRoomActive() && dung_want_lights_out_copy != 0;
}

/* From the load of the new room to the landing in it, while nothing of either room is seen. */
bool GbaAlttp_RoomChangesInBlack(void) {
  enum { kDungeonModule = 7,
         kRoomScroll = 2,
         kFirstBlackStep = 3,
         kLandingStep = 12 };
  return GbaAlttp_IsBakedRoomActive() && main_module_index == kDungeonModule && submodule_index == kRoomScroll
      && subsubmodule_index >= kFirstBlackStep && subsubmodule_index < kLandingStep && GbaAlttp_PictureIsFadedOut();
}

/* A door between two halves of one of these rooms fades as well. */
bool GbaAlttp_FadesInsideRoom(void) {
  return RoomFades(dungeon_room_index);
}

/* The cartridge shows no sprite on such a way until the player steps out behind the door. The
   engine has the new room's already, and a wide view would show them beside the old room. */
static void HideSpritesOnTheWay(void) {
  enum { kDungeonModule = 7,
         kInsideRoom = 1,
         kInsideLanding = 5,
         kBetweenRooms = 2,
         kFirstStepLoaded = 2,
         kBetweenLanding = 13,  /* the step before it still lacks the layer that covers the player */
         kSprites = 0x10 };
  if (main_module_index != kDungeonModule)
    return;
  bool inside = submodule_index == kInsideRoom && GbaAlttp_FadesInsideRoom();
  bool between = submodule_index == kBetweenRooms && GbaAlttp_WayFades();
  if ((inside && subsubmodule_index > 0 && subsubmodule_index < kInsideLanding)
      || (between && subsubmodule_index >= kFirstStepLoaded && subsubmodule_index < kBetweenLanding))
    TM_copy &= ~kSprites;
  else if (inside || between)
    TM_copy |= kSprites;
}

/* The new room is loaded while the old one is still seen, so its moving tiles wait for the black. */
bool GbaAlttp_AnimatedTilesWait(void) {
  enum { kDungeonModule = 7,
         kRoomScroll = 2,
         kFirstBlackStep = 3 };
  return GbaAlttp_WayFades() && main_module_index == kDungeonModule && submodule_index == kRoomScroll
      && subsubmodule_index < kFirstBlackStep;
}

/** Once a frame, after the step of the way has run. */
void GbaAlttp_RunRoomFade(void) {
  HideSpritesOnTheWay();
  if (GbaAlttp_RoomChangesInBlack())
    GbaAlttp_ApplyAnimatedTiles();
}
