/* @layer renderer-components @kind logic */
import type { StudioPack, StudioReplacement } from '../SpriteStudio.type';

const isEmpty = (replacement: StudioReplacement): boolean =>
  Object.keys(replacement.cells).length === 0 && Object.keys(replacement.palettes).length === 0;

const packWith = (pack: StudioPack, replacement: StudioReplacement): StudioPack => {
  const others = pack.replacements.filter((candidate) => candidate.target !== replacement.target);
  return { ...pack, edited: true, replacements: isEmpty(replacement) ? others : [...others, replacement] };
};

export { packWith };
