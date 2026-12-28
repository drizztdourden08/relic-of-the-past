/* @layer core-game-hooks @kind native */
// The flute duck's skipped picture (kCutContent_DuckWingFrame).
//
// The duck that answers the flute (ancilla 0x27) flaps through three pictures and tells the picture
// upload which one it wants with a byte: 0, 0x20 or 0x40. The upload (nmi.c) reads that byte as "a
// duck picture is wanted" and skips when it is 0, so the first picture, wings up, is never sent and
// the picture before it stays on screen for those frames. The same byte is 0 while no duck was ever
// out, which is why the test cannot be dropped: the upload target is two rows of sprite sheet 0
// that the duck owns only while it flies.
//
// With the option on the upload also runs for the value 0 while a flute duck is out. The source it
// then reads is the one the game already computes for that value on every frame (misc.c), the first
// picture of the duck's own sheet. Nothing is stored and no game value is written.
#include "game_hooks_internal.h"
#include "cut_content.h"

enum {
  kFluteDuckAncilla = 0x27,
  kAncillaSlots = 10,
};

static bool FluteDuckOut(void) {
  for (int i = 0; i < kAncillaSlots; i++)
    if (ancilla_type[i] == kFluteDuckAncilla) return true;
  return false;
}

// Whether the duck picture is uploaded this frame (nmi.c): the vendored test, |frame| not 0, or also
// the first picture while a flute duck is out.
bool GameHook_DuckPictureWanted(uint8 frame) {
  if (frame != 0) return true;
  return (enhanced_features4 & kCutContent_DuckWingFrame) != 0 && FluteDuckOut();
}
