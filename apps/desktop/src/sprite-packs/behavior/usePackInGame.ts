/* @layer renderer-hooks @kind hook */
import { useCallback } from 'react';
import { useSettings, useText } from '@drizztdourden08/brock-react';
import { toast } from '@drizztdourden08/tessera/composites';
import type { AppSettings } from '@app/settings.type';
import { spriteRefusalText } from '@app/storage/sprite-packs-store';
import { idsWithout } from '../ids-without';
import { inTurn } from '../in-turn';
import { packRefusals } from '../pack-refusals';
import { REFUSALS_SHOWN, SPRITE_TOAST_MS } from '../sprite-pack-host.constants';
import type { useOnPacks } from './useOnPacks';
import { useStudioTask } from './useStudioTask';

const usePackInGame = ({ romFile, setOnIds }: Pick<ReturnType<typeof useOnPacks>, 'romFile' | 'setOnIds'>) => {
  const run = useStudioTask();
  const text = useText();
  const { patch } = useSettings<AppSettings>();

  const showRefusals = useCallback(async (packId: string) => {
    const refusals = await inTurn(() => packRefusals(packId, romFile));
    refusals.slice(0, REFUSALS_SHOWN).forEach((refusal) => {
      const { name, target } = refusal;
      toast({
        id: `sprite-refused:${packId}:${target}`,
        message: `${name}: ${text(spriteRefusalText(refusal))}`,
        variant: 'danger',
        duration: SPRITE_TOAST_MS,
      });
    });
  }, [romFile, text]);

  const setPackOn = useCallback((packId: string, on: boolean) => run(async () => {
    await setOnIds((now) => (on ? [...idsWithout(now, packId), packId] : idsWithout(now, packId)));
    if (on) await showRefusals(packId);
  }, undefined), [run, setOnIds, showRefusals]);

  const playWith = useCallback((packId: string) => run(async () => {
    await setOnIds((now) => [packId, ...idsWithout(now, packId)]);
    patch({ spriteReplacement: true });
    await showRefusals(packId);
  }, undefined), [patch, run, setOnIds, showRefusals]);

  return { setPackOn, playWith };
};

export { usePackInGame };
