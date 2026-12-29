/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Callout, Card, EmptyState, Stack, Title } from '@drizztdourden08/tessera/primitives';
import { RoundPoints } from '@app/compounds/RoundPoints';
import { problemText } from '@app/hide-draft';
import { useHideStore } from '@app/stores/hide-store';
import { OpenTable } from './sub-components/OpenTable';
import { Players } from './sub-components/Players';
import { RulesList } from './sub-components/RulesList';
import { TableTools } from './sub-components/TableTools';
import './HideAndSeek.css';

const HideAndSeek = () => {
  const t = useT();
  const { me, table, game, isIn, problem } = useHideStore();
  if (me === null) return <EmptyState message={t('hide-and-seek:open.no-game')} />;
  if (table === null || game === null || (game.end !== null && !isIn)) return <OpenTable />;
  const props = { table, game, me };
  return (
    <Stack gap="lg">
      <Title level={2}>{t('hide-and-seek:open.of', { name: table.host })}</Title>
      {problem !== null && <Callout tone="warning">{problemText(problem, t)}</Callout>}
      <Card title={t('hide-and-seek:players.title')}>
        <Stack gap="md">
          <Players {...props} />
          <TableTools {...props} isIn={isIn} />
        </Stack>
      </Card>
      {game.results.length > 0 && <Card title={t('hide-and-seek:points.title')}><RoundPoints game={game} me={me} ready={table.ready} /></Card>}
      <Card title={t('hide-and-seek:rules.title')}><RulesList rules={game.rules} /></Card>
    </Stack>
  );
};

export { HideAndSeek };
