/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { Button, Flex } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import type { NameEditorActionsProps } from './names-pane.type';

const NameEditorActions = (props: NameEditorActionsProps) => {
  const { name, label, used } = props;
  const t = useT();
  const { inline } = name;
  const handleInline = useCallback(() => { void inline(); }, [inline]);

  return (
    <Flex gap="sm" wrap>
      {name.removable ? (
        <Button variant="danger" size="sm" disabled={used} onClick={name.reset}>
          {t('language-editor:names.remove', { name: label })}
        </Button>
      ) : (
        <Button variant="secondary" size="sm" disabled={!name.canReset} onClick={name.reset}>
          {t('language-editor:names.reset')}
        </Button>
      )}
      <Button variant="tertiary" size="sm" disabled={!used} onClick={handleInline}>
        {t('language-editor:names.inline')}
      </Button>
    </Flex>
  );
};

export { NameEditorActions };
