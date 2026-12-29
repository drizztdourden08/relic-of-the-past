/* @layer renderer-components @kind component */
import { useProfilesStore, useT } from '@drizztdourden08/brock-react';
import { Card, EmptyState, Flex, Stack, Text, Title } from '@drizztdourden08/tessera/primitives';
import { formatRunTime } from '@rotp/run-record';
import { useRaceRun } from './behavior/useRaceRun';
import type { RaceMenuPageProps } from './RaceMenuPage.type';
import { RaceActions } from './sub-components/RaceActions';
import { RaceNow } from './sub-components/RaceNow';
import { RaceRulesList } from './sub-components/RaceRulesList';
import './RaceMenuPage.css';

const RaceMenuPage = ({ players }: RaceMenuPageProps) => {
  const t = useT();
  const profile = useProfilesStore((s) => s.active);
  const { run, state, realMs, forfeit } = useRaceRun(profile?.id ?? null);
  const race = profile?.race;
  if (profile === null || race === undefined) return <EmptyState message={t('race:page.none')} />;

  return (
    <Stack gap="lg" className="race-page">
      <Flex justify="between" align="center" gap="md" wrap>
        <Title level={2}>{race.name}</Title>
        <Text className="race-page__clock" role="timer" mono numeric>{formatRunTime(realMs)}</Text>
      </Flex>
      {players}
      <Card title={t('race:page.now')}><RaceNow race={race} run={run} state={state} /></Card>
      <Card title={t('race:wizard.step.rules')} subtitle={t('race:page.rules-note')}><RaceRulesList race={race} /></Card>
      <RaceActions race={race} run={run} onForfeit={forfeit} />
    </Stack>
  );
};

export { RaceMenuPage };
