/* @layer renderer-components @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { NodeFieldForm } from './NodeFieldForm';
import type { NodeFieldSectionProps } from './NodeFieldForm.type';

const LooksSection = (props: NodeFieldSectionProps) => {
  const t = useT();

  return (
    <Box className="hud-inspect__group">
      <Text className="hud-editor__hint">{t('hud-editor:looks-section.hint')}</Text>
      <NodeFieldForm {...props} names={['states']} />
    </Box>
  );
};

export { LooksSection };
