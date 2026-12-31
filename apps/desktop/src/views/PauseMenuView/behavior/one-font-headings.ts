/* @layer renderer-hud @kind logic */
import { defaultPauseNames } from '@rotp/languages';
import type { PauseHeadingWords } from '../../../composites/PauseHeading';

const oneFontHeadings = (headings: PauseHeadingWords): PauseHeadingWords => {
  const written = Object.entries(headings).filter(([, word]) => word !== undefined);
  return { ...defaultPauseNames.labels, ...Object.fromEntries(written) };
};

export { oneFontHeadings };
