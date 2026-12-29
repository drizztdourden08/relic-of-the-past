/* @layer renderer-components @kind component */
import { useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { ListItemList, ListItemRow } from '@drizztdourden08/tessera/composites';
import { Card, SegmentedControl, Stack, Text } from '@drizztdourden08/tessera/primitives';
import type { SharePresetId } from '@rotp/play-together';
import { togetherLobby } from '@app/game/together-lobby';
import { usePlayLobbyStore } from '@app/stores/play-lobby-store';
import { useTogetherStore } from '@app/stores/together-store';
import { LobbyHead, PlayLobby } from '@app/views/PlayLobby';
import { PLAY_TOGETHER_SCREEN, SHARE_ORDER } from './PlayTogether.constants';

const PlayTogether = () => {
  const t = useT();
  const { status, play, players } = usePlayLobbyStore();
  const shared = useTogetherStore(({ share }) => share);
  const [share, setShare] = useState<SharePresetId>('everything');
  if (play === 'together' && status !== 'off') {
    return (
      <Stack gap="lg">
        <LobbyHead onLeave={togetherLobby.leave} />
        <Card title={t('play-together:players')}>
          <Stack gap="md">
            <ListItemList label={t('play-together:players')}>{players.map((name) => <ListItemRow key={name} name={name} />)}</ListItemList>
            {shared !== null && <Text tone="faint">{t(`play-together:share.${shared}.description`)}</Text>}
          </Stack>
        </Card>
      </Stack>
    );
  }
  return (
    <PlayLobby
      screen={PLAY_TOGETHER_SCREEN}
      note={t('play-together:note')}
      onJoin={(who) => void togetherLobby.join(who)}
      onOpen={(who) => void togetherLobby.open({ ...who, share, title: t('play-together:game-of', { name: who.name }) })}
    >
      <SegmentedControl<SharePresetId>
        label={t('play-together:share.label')}
        description={t(`play-together:share.${share}.description`)}
        value={share}
        options={SHARE_ORDER.map((value) => ({ value, label: t(`play-together:share.${value}`) }))}
        onChange={setShare}
      />
    </PlayLobby>
  );
};

export { PlayTogether };
