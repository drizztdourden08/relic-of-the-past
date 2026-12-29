/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Callout, Card, Stack, Title } from '@drizztdourden08/tessera/primitives';
import { RoundPoints } from '@app/compounds/RoundPoints';
import { hideLobby } from '@app/game/hide-lobby';
import { problemText } from '@app/hide-draft';
import { useHideStore } from '@app/stores/hide-store';
import { LobbyHead } from '@app/views/PlayLobby';
import { useCloseOnRound } from './behavior/useCloseOnRound';
import { LobbyStart } from './sub-components/LobbyStart';
import { NextGame } from './sub-components/NextGame';
import { Players } from './sub-components/Players';
import { RulesList } from './sub-components/RulesList';
import { TableTools } from './sub-components/TableTools';
import './HideAndSeek.css';

const HideAndSeek = () => {
  const t = useT();
  const { me, table, game, isIn, problem } = useHideStore();
  useCloseOnRound();
  if (me === null) return <LobbyStart />;
  if (table === null || game === null || (game.end !== null && !isIn)) return <Stack gap="lg"><LobbyHead onLeave={hideLobby.leave} /><NextGame game={game} /></Stack>;
  const props = { table, game, me };
  return (
    <Stack gap="lg">
      <LobbyHead onLeave={hideLobby.leave} />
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
