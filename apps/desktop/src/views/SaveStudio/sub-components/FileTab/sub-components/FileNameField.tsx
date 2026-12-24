/* @layer renderer-components @kind component */
import { useEffect, useState } from 'react';
import { Button, Field, Flex, TextInput } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { NAME_LENGTH, encodePlayerName } from '@rotp/game-core';
import type { FileNameFieldProps } from '../FileTab.type';

const FileNameField = ({ name, writable, onRename }: FileNameFieldProps) => {
  const t = useT();
  const [draft, setDraft] = useState(name);

  useEffect(() => { setDraft(name); }, [name]);

  const changed = draft.trimEnd() !== name;
  const valid = encodePlayerName(draft) !== null;
  const ready = writable && changed && valid;

  return (
    <Field
      label={t('save-studio:file.name')}
      hint={t('save-studio:name.hint', { count: NAME_LENGTH })}
      error={changed && !valid ? t('save-studio:name.invalid') : undefined}
    >
      <Flex gap="xs" align="center">
        <TextInput
          type="text"
          value={draft}
          maxLength={NAME_LENGTH}
          aria-label={t('save-studio:file.name')}
          disabled={!writable}
          invalid={changed && !valid}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => { if (event.key === 'Enter' && ready) onRename(draft); }}
        />
        <Button variant="secondary" size="sm" disabled={!ready} onClick={() => onRename(draft)}>
          {t('save-studio:file.rename')}
        </Button>
      </Flex>
    </Field>
  );
};

export { FileNameField };
