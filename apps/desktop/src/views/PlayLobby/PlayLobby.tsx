/* @layer renderer-components @kind component */
import { useT, useText } from '@drizztdourden08/brock-react';
import { Button, Callout, Flex, SegmentedControl, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { useOptionalGameSession } from '@app/hooks/useOptionalGameSession';
import { usePlayLobbyStore } from '@app/stores/play-lobby-store';
import { useLobbyDraft } from './behavior/useLobbyDraft';
import { LOBBY_WAYS } from './PlayLobby.constants';
import type { LobbyDraft, LobbyFormProps } from './PlayLobby.type';
import { GameFirst } from './sub-components/GameFirst';
import { LobbyFields } from './sub-components/LobbyFields';

const PlayLobby = ({ screen, note, children, ...doors }: LobbyFormProps) => {
  const t = useT();
  const text = useText();
  const session = useOptionalGameSession();
  const { status, failure } = usePlayLobbyStore();
  const { draft, change, isReady, go } = useLobbyDraft(doors);
  if (session?.game.isRunning !== true) return <GameFirst screen={screen} />;
  const { way } = draft;
  return (
    <Stack gap="lg">
      <Text as="p" tone="faint">{note}</Text>
      <Callout tone="info">{t('play-lobby:young')}</Callout>
      {failure !== null && <Callout tone="warning">{text(failure)}</Callout>}
      <SegmentedControl<LobbyDraft['way']>
        label={t('play-lobby:title')}
        value={way}
        options={LOBBY_WAYS.map((value) => ({ value, label: t(`play-lobby:way.${value}`) }))}
        onChange={(next) => change({ way: next })}
      />
      <LobbyFields draft={draft} onChange={change} />
      {way === 'open' && children}
      <Flex>
        <Button variant="primary" disabled={!isReady} loading={status !== 'off'} onClick={go}>{t(way === 'open' ? 'play-lobby:way.open' : 'play-lobby:join')}</Button>
      </Flex>
    </Stack>
  );
};

export { PlayLobby };
