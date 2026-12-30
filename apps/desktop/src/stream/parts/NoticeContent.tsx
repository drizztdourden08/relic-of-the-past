/* @layer renderer-app @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { getCheck } from '@rotp/game-data';
import type { ItemId } from '@rotp/game-data';
import { CheckCard } from '@app/compounds/ChecksTracker';
import { OnlineNoticeToast } from '@app/views/CheckToasts/sub-components/OnlineNoticeToast';
import type { NoticeContentProps } from '../stream.type';

const NoticeContent = ({ notice }: NoticeContentProps) => {
  const { card, more = [] } = notice;
  if (!card) return <OnlineNoticeToast notice={notice} />;

  return (
    <Box className="check-toast">
      <CheckCard
        check={getCheck(card.checkId)}
        status="completed"
        item={(card.item ?? undefined) as ItemId | undefined}
        foreignItem={card.foreignItem ?? undefined}
        picture={card.picture ?? undefined}
      />
      {more.map((line) => <Text key={line} className="check-toast__more">{line}</Text>)}
    </Box>
  );
};

export { NoticeContent };
