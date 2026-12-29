/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { FactsPanel } from '@drizztdourden08/tessera/composites';
import { Button, Card, Flex, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { hideLobby } from '@app/game/hide-lobby';
import { useHideLobbyStore } from '@app/stores/hide-lobby-store';

const LobbyHead = () => {
  const t = useT();
  const { status, server, code } = useHideLobbyStore();
  if (status === 'off') return null;
  return (
    <Card title={t('hide-and-seek:lobby.title')}>
      <Stack gap="md">
        <FactsPanel layout="rows" groups={[[
          { label: t('race-lobby:lobby.code'), value: code, mono: true, copyable: true },
          { label: t('race-lobby:server.label'), value: server },
        ]]} />
        <Flex gap="md" align="center" wrap>
          <Button variant="ghost" onClick={hideLobby.leave}>{t('hide-and-seek:lobby.leave')}</Button>
          <Text tone="faint">{t(`hide-and-seek:lobby.status.${status}`)}</Text>
        </Flex>
      </Stack>
    </Card>
  );
};

export { LobbyHead };
