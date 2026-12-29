/* @layer package @kind logic */
import { CLUES, HIDE_LIMITS, PICTURE_AROUND, PICTURE_KINDS } from './hide-rules.constants';
import type { ClueStep, PictureRules, PieceSize } from './hide-rules.type';
import type { Refuse } from './refusal.type';
import { choiceAt, listAt, numberAt, recordAt, refuseTwice } from './rule-readers';

const SIZES_FIELD = 'picture.sizes';
const CLUES_FIELD = 'picture.clues';

const parseSizes = (value: unknown, refuse: Refuse): PieceSize[] => {
  const sizes = listAt(value, SIZES_FIELD, HIDE_LIMITS.steps, refuse).map((size): PieceSize => (
    size === 'whole' ? size : numberAt(size, SIZES_FIELD, HIDE_LIMITS.pieceSize, refuse)
  ));
  if (sizes.slice(0, -1).includes('whole')) refuse(SIZES_FIELD, 'whole-not-last');
  const numbers = sizes.filter((size) => size !== 'whole');
  if (numbers.some((size, at) => at > 0 && size <= (numbers[at - 1] ?? 0))) refuse(SIZES_FIELD, 'not-growing');
  return sizes;
};

const parseClues = (value: unknown, steps: number, refuse: Refuse): ClueStep[] => {
  const clues = listAt(value, CLUES_FIELD, { min: 0, max: CLUES.length }, refuse).flatMap((entry): ClueStep[] => {
    const { clue: name, step: from } = recordAt(entry, CLUES_FIELD, refuse);
    const clue = choiceAt(name, CLUES_FIELD, CLUES, refuse);
    const step = numberAt(from, CLUES_FIELD, HIDE_LIMITS.steps, refuse);
    if (step > steps) refuse(CLUES_FIELD, 'after-last-step', { min: 1, max: steps });
    return clue === null ? [] : [{ clue, step }];
  });
  refuseTwice(clues.map(({ clue }) => clue), CLUES_FIELD, refuse);
  return clues;
};

const parsePictureRules = (value: unknown, refuse: Refuse): PictureRules => {
  const from = recordAt(value, 'picture', refuse);
  const kind = choiceAt(from.kind, 'picture.kind', PICTURE_KINDS, refuse) ?? 'live';
  const sizes = parseSizes(from.sizes, refuse);
  const clues = parseClues(from.clues, sizes.length, refuse);
  if (kind === 'words' && clues.length === 0) refuse(CLUES_FIELD, 'no-clue-at-all');
  return {
    kind,
    around: choiceAt(from.around, 'picture.around', PICTURE_AROUND, refuse) ?? 'spot',
    everySeconds: numberAt(from.everySeconds, 'picture.everySeconds', HIDE_LIMITS.everySeconds, refuse),
    sizes,
    clues,
  };
};

export { parsePictureRules };
