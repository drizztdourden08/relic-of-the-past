/* @layer core-game-hooks @kind native */
// A held button hurries the text of the Triforce.
//
// The message sets its own speed, one letter every second frame. While a button of the pad's face is
// held the line speed is 0, which the engine writes as a whole line at once, and it goes back when the
// button is let go. The waits for a button stay: they ask for a new press.
#include "text.h"

#include "game_hooks_internal.h"
#include "handheld.h"

enum {
  kTriforceMessage = 0x173,
  kTextSpeed = 2,
  kFaceButtons = 0xc0,  // B and Y in the high byte of the pad, A and X in the low one
};

void TextHurry_Step(void) {
  if (!Handheld(kHandheld_FasterEnding) || dialogue_message_index != kTriforceMessage) return;
  if ((joypad1H_last | joypad1L_last) & kFaceButtons)
    vwf_line_speed = vwf_line_speed_cur = 0;
  else if (vwf_line_speed == 0)
    vwf_line_speed = vwf_line_speed_cur = kTextSpeed;
}
