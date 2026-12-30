/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { FactsPanel } from '@drizztdourden08/tessera/composites';
import { raceCode, raceRulesKept } from '@rotp/run-record';
import { itemsText } from '@app/race-draft';
import { useRaceBuild } from '../behavior/useRaceBuild';
import type { RaceFactsProps } from '../RaceMenuPage.type';

const RaceNow = ({ race, run, state }: RaceFactsProps) => {
  const t = useT();
  const code = useMemo(() => raceCode(race), [race]);
  const build = useRaceBuild(run);
  return (
    <FactsPanel
      layout="rows"
      groups={[[
        { label: t('race:page.state'), value: run?.marks.includes('race-ended') === true ? t('race-lobby:end.ended') : t(`race:state.${state}`) },
        { label: t('race:code.short'), value: code, mono: true, copyable: true },
        { label: t('race:items.label'), value: itemsText(race.items, t) },
        ...(run === null ? [] : [{ label: t('race:rules-kept.label'), value: raceRulesKept(run) ? t('race:rules-kept.yes') : t('race:rules-kept.no') }]),
        ...(run?.proof === undefined ? [] : [{ label: t('race:proof.label'), value: t(`race:proof.${run.proof.state}`, { frame: run.proof.frame ?? 0, percent: run.proof.slowPercent }) }]),
        ...(build === null ? [] : [{ label: t('build-code:build'), value: build }]),
      ]]}
    />
  );
};

export { RaceNow };
