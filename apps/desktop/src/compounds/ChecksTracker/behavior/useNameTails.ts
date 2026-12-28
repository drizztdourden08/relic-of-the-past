/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { useText } from '@drizztdourden08/brock-react';
import type { GroupNode } from '@rotp/game-data';
import { checkName } from '@app/game/record-text';
import type { NameTails } from '../ChecksTracker.type';
import { nameTailsOf } from './name-tails-of';

const namesIn = (node: GroupNode): string[] => [...node.checks.map(checkName), ...node.children.flatMap(namesIn)];

const useNameTails = (node: GroupNode): NameTails => {
  const text = useText();
  return useMemo(() => nameTailsOf(namesIn(node)), [node, text]);
};

export { useNameTails };
