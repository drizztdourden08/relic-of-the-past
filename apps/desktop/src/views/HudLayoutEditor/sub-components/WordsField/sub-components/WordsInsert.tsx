/* @layer renderer-components @kind component */
import { Select } from '@drizztdourden08/tessera/primitives';
import { useT, useText } from '@drizztdourden08/brock-react';
import { textsForPlace, useLayoutRefs } from '@app/hud-layout-editing/layout-refs';
import type { WordsInsertProps } from '../WordsField.type';

const WordsInsert = (props: WordsInsertProps) => {
  const t = useT();
  const text = useText();
  const { insideRepeat = false, onInsert } = props;
  const { place } = useLayoutRefs();
  const names = textsForPlace(place, insideRepeat);

  if (names.length === 0) return null;
  return (
    <Select
      size="sm"
      value=""
      aria-label={t('hud-editor:words.insert')}
      options={[
        { value: '', label: t('hud-editor:words.insert') },
        ...names.map(({ name, note }) => ({ value: name, label: `{${name}}`, description: text(note) })),
      ]}
      onChange={(name) => { if (name) onInsert(`{${name}}`); }}
    />
  );
};

export { WordsInsert };
