/* @layer renderer-components @kind component */
import { Box, Text, Tooltip } from '@drizztdourden08/tessera/primitives';
import type { PreviewFieldProps } from './PreviewField.type';

const PreviewField = (props: PreviewFieldProps) => {
  const { label, hint, children } = props;
  return (
    <Tooltip content={hint}>
      <Box className="hud-toolbar__field">
        <Text className="hud-toolbar__field-label">{label}</Text>
        {children}
      </Box>
    </Tooltip>
  );
};

export { PreviewField };
