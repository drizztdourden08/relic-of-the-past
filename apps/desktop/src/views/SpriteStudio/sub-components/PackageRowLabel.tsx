/* @layer renderer-components @kind component */
import { Flex, Text } from '@drizztdourden08/tessera/primitives';
import type { PackageRowLabelProps } from './PackageRowLabel.type';

const PackageRowLabel = ({ name, note, value }: PackageRowLabelProps) => (
  <Flex justify="between" align="center" gap="md">
    <Flex direction="column">
      <Text variant="label">{name}</Text>
      <Text variant="caption" tone="muted">{note}</Text>
    </Flex>
    <Text variant="caption" tone="muted" numeric className="sprite-studio__package-value">{value}</Text>
  </Flex>
);

export { PackageRowLabel };
