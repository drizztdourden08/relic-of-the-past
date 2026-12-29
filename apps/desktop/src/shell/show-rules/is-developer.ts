/* @layer renderer-app @kind logic */
import type { ShowContext } from '@drizztdourden08/brock-react';

const isDeveloper = ({ flags }: ShowContext): boolean => flags.developer === true;

export { isDeveloper };
