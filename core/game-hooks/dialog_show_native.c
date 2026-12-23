/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"
#include "src/nmi.h"

enum { kRenderState_Characters = 3,
       kBorderTop = 0,
       kBorderMiddle = 6,
       kBorderBottom = 12,
       kBorderMiddleRows = 6,
       kBorderRowWords = 26,
       kBorderRows = kBorderMiddleRows + 2 };

static void PaintBorder(void) {
  uint16 stripes[kBorderRows * kBorderRowWords + 1];
  uint16 cursor = text_msgbox_topleft_copy;
  RenderText_DrawBorderInitialize();
  uint16 *d = RenderText_DrawBorderRow(stripes, kBorderTop);
  for (int i = 0; i < kBorderMiddleRows; i++)
    d = RenderText_DrawBorderRow(d, kBorderMiddle);
  RenderText_DrawBorderRow(d, kBorderBottom);
  text_msgbox_topleft_copy = cursor;
  HandleStripes14((const uint8 *)stripes);
}

void DialogShowNative_Repaint(bool bordered) {
  if (text_render_state > kRenderState_Characters) return;
  if (bordered) PaintBorder();
  if (text_render_state == kRenderState_Characters) RenderText_Refresh();
}
