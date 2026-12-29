/* @layer renderer-app @kind logic */
import type { ShowContext } from '@drizztdourden08/brock-react';

const isRaceProfile = ({ profile }: ShowContext): boolean => profile?.race !== undefined;

export { isRaceProfile };
