/* @layer renderer-components @kind logic */
import type { HudLayout, HudWordsReader } from '@rotp/hud';
import { placeLayout } from '@app/views/HudLayoutView';
import { measureOf } from '../measure-of';
import type { EditorSampleState } from '../sample-state.type';
import { draftId } from './draft-id';

const opensInHud = (doc: HudLayout, sample: EditorSampleState, words: HudWordsReader, element: string): boolean => {
  try {
    return placeLayout(doc, sample.view, measureOf(sample, words)).all.some(({ id }) => draftId(id) === element);
  } catch {
    return false;
  }
};

export { opensInHud };
