/* @layer renderer-hooks @kind logic */
import { useMemo } from 'react';
import { useText } from '@drizztdourden08/brock-react';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { allSpriteTargets } from '@rotp/game-data';
import type { SpriteTargetRecord } from '@rotp/game-data';
import { TARGET_NAMES } from './target-names.constants';

const useNamedTargets = (targets?: readonly SpriteTargetRecord[]): readonly SpriteTargetRecord[] => {
  const text = useText();
  return useMemo(() => (targets ?? allSpriteTargets()).map((target) => {
    const key = TARGET_NAMES[target.id];
    return key ? { ...target, name: text(msg(key)) } : target;
  }), [targets, text]);
};

export { useNamedTargets };
