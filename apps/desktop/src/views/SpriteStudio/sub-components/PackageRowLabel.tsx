/* @layer renderer-components @kind component */
import { Inline, Text } from '@drizztdourden08/tessera/primitives';
import type { PackageRowLabelProps } from './PackageRowLabel.type';

const PackageRowLabel = ({ name, note }: PackageRowLabelProps) => (
  <Inline gap="sm">
    <Text>{name}</Text>
    <Text variant="caption" tone="muted">{note}</Text>
  </Inline>
);

export { PackageRowLabel };
