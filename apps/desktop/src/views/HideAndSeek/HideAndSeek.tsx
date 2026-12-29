/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Callout, Card, Stack, Title } from '@drizztdourden08/tessera/primitives';
import { RoundPoints } from '@app/compounds/RoundPoints';
import { problemText } from '@app/hide-draft';
import { useHideStore } from '@app/stores/hide-store';
import { useCloseOnRound } from './behavior/useCloseOnRound';
import { LobbyHead } from './sub-components/LobbyHead';
import { NextGame } from './sub-components/NextGame';
import { NoGame } from './sub-components/NoGame';
import { Players } from './sub-components/Players';
import { RulesList } from './sub-components/RulesList';
import { TableTools } from './sub-components/TableTools';
import './HideAndSeek.css';

const HideAndSeek = () => {
  const t = useT();
  const { me, table, game, isIn, problem } = useHideStore();
  useCloseOnRound();
  if (me === null) return <NoGame />;
  if (table === null || game === null || (game.end !== null && !isIn)) return <Stack gap="lg"><LobbyHead /><NextGame game={game} /></Stack>;
  const props = { table, game, me };
  return (
    <Stack gap="lg">
      <LobbyHead />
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
