/* @layer renderer-hooks @kind logic */
import { useMemo } from 'react';
import { useText } from '@drizztdourden08/brock-react';
import { allSpriteTargets } from '@rotp/game-data';
import type { SpriteTargetRecord } from '@rotp/game-data';
import { targetName } from './target-name';

const useNamedTargets = (targets?: readonly SpriteTargetRecord[]): readonly SpriteTargetRecord[] => {
  const text = useText();
  return useMemo(
    () => (targets ?? allSpriteTargets()).map((target) => ({ ...target, name: targetName(target, text) })),
    [targets, text],
  );
};

export { useNamedTargets };
