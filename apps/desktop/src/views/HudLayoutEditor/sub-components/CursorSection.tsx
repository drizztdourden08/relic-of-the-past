/* @layer renderer-components @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { NodeFieldForm } from './NodeFieldForm';
import type { NodeFieldSectionProps } from './NodeFieldForm.type';

const CursorSection = (props: NodeFieldSectionProps) => {
  const t = useT();

  return (
    <Box className="hud-inspect__group">
      <Text className="hud-editor__hint">{t('hud-editor:cursor-section.hint')}</Text>
      <NodeFieldForm {...props} names={['focus']} />
    </Box>
  );
};

export { CursorSection };
