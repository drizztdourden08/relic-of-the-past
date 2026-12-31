/* @layer core-game-hooks @kind native */
// The cone of the Lamp stays when a torch of the dark room burns. The original takes the layer of the cone
// off the sub screen with the first torch, and goes on moving it with Link. So it only has to be shown: the
// room around it keeps the light the torches give.
#include "look_parts.h"
#include "handheld.h"

#include "game_hooks_internal.h"
#include "src/variables.h"

enum { kConeLayer = 1,
       kModule_Dungeon = 7 };

void LookLampCone_Apply(Ppu *ppu) {
  if (!Handheld(kHandheld_LampConeStays) || main_module_index != kModule_Dungeon || !player_is_indoors) return;
  bool was_taken_off = hdr_dungeon_dark_with_lantern && dung_want_lights_out && dung_num_lit_torches != 0 && TS_copy == 0;
  if (was_taken_off && GameHook_CarriesDarkRoomLight()) ppu->screenEnabled[1] |= kConeLayer;
}
