/* @layer core-game-hooks @kind native */
// The message load's one seam for the cut content options that change a loaded text.
//
// Text_LoadCharacterBuffer expands a message into the text buffer and then ends it. Right before the
// end goes in, the options below see the loaded text and may write another one or add to it: the
// wanted sign's caption (cut_wanted_sign.c) and the Japanese layout of the Hylian tablets
// (cut_hylian_glyphs.c). The hosts of the grove take the zeros in front of a number out here too
// (grove/grove_talk.c), and a price a mod changed is spoken last (mods/mod_spoken_prices.c). Each one tests its own gate and its own message, and hands the end back
// unmoved when it does not apply, so with every option off the buffer is the vendored one.
#include "game_hooks_internal.h"
#include "cut_content.h"
#include "grove/grove.h"
#include "handheld/text.h"
#include "mods/mod_spoken_prices.h"

enum {
  kEuEncodingFlag = 1,
  kUsCommandStart = 0x67,
  kEuScrollByte = 0x80,
  kEuWaitkeyByte = 0x81,
  kEuLine1Byte = 0x82,
};

// The byte that spells the scroll, the wait for a button or a line start in the loaded blob's encoding.
uint8 CutText_CommandByte(uint8 cmd) {
  if ((g_zenv.dialogue_flags & kEuEncodingFlag) == 0) return (uint8)(kUsCommandStart + cmd);
  if (cmd == kCutTextCmd_Scroll) return kEuScrollByte;
  if (cmd == kCutTextCmd_Waitkey) return kEuWaitkeyByte;
  return (uint8)(kEuLine1Byte + cmd - kCutTextCmd_Line1);
}

// End of the message load (messaging.c, Text_LoadCharacterBuffer): |end| is where the loaded text
// stops. Returns where it stops now.
uint8 *GameHook_CutContentText(uint8 *end) {
  end = Grove_LoadedText(CutHylian_Layout(end));
  return TextPages_Rewrite(Mods_SpeakPrices(CutWantedSign_Caption(end)));
}
