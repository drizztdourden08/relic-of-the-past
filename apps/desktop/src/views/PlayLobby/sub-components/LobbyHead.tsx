/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { FactsPanel } from '@drizztdourden08/tessera/composites';
import { Button, Card, Flex, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { usePlayLobbyStore } from '@app/stores/play-lobby-store';
import type { LobbyHeadProps } from '../PlayLobby.type';

const LobbyHead = ({ onLeave }: LobbyHeadProps) => {
  const t = useT();
  const { status, server, code } = usePlayLobbyStore();
  if (status === 'off') return null;
  return (
    <Card title={t('play-lobby:title')}>
      <Stack gap="md">
        <FactsPanel layout="rows" groups={[[
          { label: t('race-lobby:lobby.code'), value: code, mono: true, copyable: true },
          { label: t('race-lobby:server.label'), value: server },
        ]]} />
        <Flex gap="md" align="center" wrap>
          <Button variant="ghost" onClick={onLeave}>{t('play-lobby:leave')}</Button>
          <Text tone="faint">{t(`play-lobby:status.${status}`)}</Text>
        </Flex>
      </Stack>
    </Card>
  );
};

export { LobbyHead };
