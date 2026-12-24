/* @layer renderer-components @kind hook */
import { useState } from 'react';
import { planNeeds } from '@rotp/navigation';
import { dynamicText } from '../../../behavior/dynamic-text';
import { refusedLine } from '../../PresetPicker';
import { ALL_SEPARATOR, FILL_KEY, NEEDS_LEFT_KEY } from '../StoryTab.constants';
import type { FillNeedsParams, FillNote } from '../StoryTab.type';

const useFillNeeds = ({ row, block, base, change }: FillNeedsParams) => {
  const { check, name, needs, met } = row;
  const [note, setNote] = useState<FillNote | null>(null);

  const fill = (): void => {
    const { writes, refused } = planNeeds(check, block);
    const lines = refused.map((refusal) => refusedLine(refusal).text);
    setNote({ base, text: dynamicText(NEEDS_LEFT_KEY, { needs: lines.length === 0 ? needs : lines.join(ALL_SEPARATOR) }) });
    if (writes.length > 0) change({ cause: 'bulk', labelKey: FILL_KEY, labelArgs: { name }, writes });
  };

  return { fill, left: met || note?.base !== base ? null : note.text };
};

export { useFillNeeds };
