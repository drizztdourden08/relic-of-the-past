/* @layer site-kit @kind logic */
import type { RunCardContent } from '../RunCard';
import { cardPicture } from './card-picture';
import { PNG_TYPE } from './card-picture.constants';
import { paintCardPicture } from './paint-card-picture';
import { readCardPalette } from './read-card-palette';

const cardPictureBlob = (card: RunCardContent, host: HTMLElement): Promise<Blob | null> => {
  const canvas = host.ownerDocument.createElement('canvas');
  if (!paintCardPicture(canvas, cardPicture(card), readCardPalette(host))) return Promise.resolve(null);
  return new Promise((resolve) => {
    canvas.toBlob(resolve, PNG_TYPE);
  });
};

export { cardPictureBlob };
