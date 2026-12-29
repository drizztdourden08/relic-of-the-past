/* @layer renderer-lib @kind logic */
import { activeAlphabet, activeTextLang, glyphSource } from '@rotp/game-core';
import type { StreamLetters } from '@rotp/stream-views';
import { bytesText } from '@app/stream-stores/bytes-text';

const held: { key: string; tiles: string; widths: string } = { key: '', tiles: '', widths: '' };

const readStreamLetters = (): StreamLetters => {
  const source = glyphSource();
  if (source && held.key !== source.key) {
    Object.assign(held, { key: source.key, tiles: bytesText.write(source.tiles()), widths: bytesText.write(source.widths()) });
  }
  return {
    font: source && { ...held, palette: source.palette },
    alphabet: activeAlphabet(),
    lang: activeTextLang() ?? null,
  };
};

export { readStreamLetters };
