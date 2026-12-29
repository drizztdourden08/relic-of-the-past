/* @layer renderer-app @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import type { ValueBoxProps } from './ValueBox.type';

const ValueBox = ({ values, children, ...rest }: ValueBoxProps) => <Box {...rest} style={values}>{children}</Box>;

export { ValueBox };
