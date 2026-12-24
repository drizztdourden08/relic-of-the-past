/* @layer renderer-components @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { NodeFieldForm } from './NodeFieldForm';
import type { HintedFieldsProps } from './NodeFieldForm.type';

const HintedFields = (props: HintedFieldsProps) => {
  const { hint, ...form } = props;

  return (
    <Box className="hud-inspect__group">
      <Text className="hud-editor__hint">{hint}</Text>
      <NodeFieldForm {...form} />
    </Box>
  );
};

export { HintedFields };
