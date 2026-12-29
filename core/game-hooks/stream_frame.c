/* @layer core-game-hooks @kind native */
// Where the picture the main loop just drew lives, for a host that sends it to a stream page.
// The main loop calls the hook once per drawn frame with the buffer it handed to the PPU. Nothing
// is rendered or copied here: the host reads the same bytes through HEAPU8 (4 bytes per pixel in
// the texture's own order, B G R then one unused byte, |pitch| bytes per row).
#include "game_hooks_internal.h"

typedef struct StreamFrameInfo {
  uint32 pixels;
  uint32 pitch;
  uint32 width;
  uint32 height;
  uint32 serial;
  uint32 inputs;
  uint32 song;
} StreamFrameInfo;

static StreamFrameInfo g_stream_frame;

void GameHook_StreamFramePresented(const uint8 *pixels, int pitch, int width, int height, int inputs) {
  g_stream_frame.pixels = (uint32)(uintptr_t)pixels;
  g_stream_frame.pitch = (uint32)pitch;
  g_stream_frame.width = (uint32)width;
  g_stream_frame.height = (uint32)height;
  g_stream_frame.inputs = (uint32)inputs;
  if ((music_unk1 & 0xf0) != 0xf0) g_stream_frame.song = music_unk1;
  g_stream_frame.serial++;
}

// Seven little-endian uint32: pixels, pitch, width, height, serial, inputs, song. |serial| is 0 until
// the first frame is drawn and goes up by one per drawn frame. |inputs| is the pad word that frame ran
// with. |song| is the last track number the game chose, 0 for none; a fade command (0xf0 to 0xff) keeps it.
EMSCRIPTEN_KEEPALIVE
int WasmStreamFrameInfo(void) {
  return (int)(uintptr_t)&g_stream_frame;
}
