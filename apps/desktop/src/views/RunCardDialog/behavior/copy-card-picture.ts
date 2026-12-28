/* @layer renderer-components @kind logic */
import { cardPictureBlob } from '@rotp/design';
import type { RunCardContent } from '@rotp/design';

const copyCardPicture = async (card: RunCardContent, host: HTMLElement): Promise<boolean> => {
  const blob = await cardPictureBlob(card, host);
  if (blob === null) return false;
  try {
    await navigator.clipboard.write([new ClipboardItem({ [blob.type]: blob })]);
    return true;
  } catch {
    return false;
  }
};

export { copyCardPicture };
