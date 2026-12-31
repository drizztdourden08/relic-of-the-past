/* @layer core-game-hooks @kind native */
#include "item_colors.h"

#include "gba_alttp_internal.h"
#include "handheld.h"

const ReplaceIcon *ItemColors_Icons(int *count_out) {
  MemBlk pictures = Handheld(kHandheld_HandheldItemColors) ? GbaAlttpAsset(kGbaAssetItemPictures) : (MemBlk){0};
  *count_out = (int)(pictures.size / sizeof(ReplaceIcon));
  return (const ReplaceIcon *)pictures.ptr;
}
