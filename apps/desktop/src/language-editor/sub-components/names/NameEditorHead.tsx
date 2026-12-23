/* @layer renderer-components @kind component */
import { Button, Flex, Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import type { NameEditorHeadProps } from './names-pane.type';

const NameEditorHead = ({ label, nameKey, onClose }: NameEditorHeadProps) => {
  const t = useT();

  return (
    <Flex gap="sm" align="center" wrap>
      <Text as="span" variant="subtitle">{label}</Text>
      <Text as="span" mono variant="caption" tone="faint">{nameKey}</Text>
      <Button variant="quiet" size="sm" className="name-editor__close" onClick={onClose}>
        {t('language-editor:names.back')}
      </Button>
    </Flex>
  );
};

export { NameEditorHead };
