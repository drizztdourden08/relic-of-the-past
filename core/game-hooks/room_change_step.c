/* @layer core-game-hooks @kind native */
// Step 6 of the menu module (80f8e9). Nothing starts it on purpose. The red potion sets step 4, and a door that
// changes the room on the same frame adds 2. The cartridge then darkens the room, sets its colours again, lights
// it up and gives the game back. The port had no code here and stopped.
#include "room_change_step.h"
#include "src/types.h"
#include "src/variables.h"
#include "src/dungeon.h"
#include "src/load_gfx.h"

static void FinishRoomChangeStep(void) {
  ApplyPaletteFilter_bounce();
  if (BYTE(palette_filter_countdown))
    return;
  dung_want_lights_out = 0;
  main_module_index = saved_module_for_menu;
  subsubmodule_index = 0;
  submodule_index = 0;
}

void GameHook_RoomChangeStep(void) {
  switch (subsubmodule_index) {
    case 0: ResetTransitionPropsAndAdvance_ResetInterface(); break;
    case 1: ApplyPaletteFilter_bounce(); break;
    case 2: Dungeon_HandleTranslucencyAndPalette(); break;
    case 3: FinishRoomChangeStep(); break;
  }
}
