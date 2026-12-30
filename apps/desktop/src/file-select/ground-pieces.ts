/* @layer renderer-hud @kind logic */
import type { FileSelectPicture } from '@rotp/game-core';
import { cutPicture } from './cut-picture';
import { GROUND_CUTS } from './ground-pieces.constants';
import { pictureToUrl } from './picture-to-url';

const groundPieces = (ground: FileSelectPicture): Record<string, string> => Object.fromEntries(
  Object.entries(GROUND_CUTS).map(([name, cut]) => [name, pictureToUrl(cutPicture(ground, cut))]),
);

export { groundPieces };
