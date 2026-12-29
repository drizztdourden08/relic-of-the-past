/* @layer renderer-app @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { RunCard } from '@rotp/design';
import { FitBox } from '@app/compounds/FitBox';
import { CARD_LIMIT } from '../stream.constants';
import type { StreamCardProps } from '../stream.type';

const StreamCard = ({ card }: StreamCardProps) => (
  <Box className="stream-card">
    <FitBox limit={CARD_LIMIT}>
      <RunCard card={card} className="stream-card__card" />
    </FitBox>
  </Box>
);

export { StreamCard };
