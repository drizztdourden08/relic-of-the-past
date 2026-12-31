/* @layer packages @kind logic */
import { encodePng } from '@rotp/packs';
import { DRAWING_RE } from './drawing.constants';
import { readDrawing } from './read-drawing';

const drawnPictures = (files: ReadonlyMap<string, string>): [path: string, png: Uint8Array][] => [...files].flatMap(([path, text]) => {
  const name = DRAWING_RE.exec(path)?.[1];
  return name === undefined ? [] : [[`people/${name}.png`, encodePng(readDrawing(text))]];
});

export { drawnPictures };
