/* @layer renderer-app @kind component */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { useRunTimes } from '../../../behavior/useRunTimes';
import { StreamCard } from '../../../parts/StreamCard';
import type { ClockedCardProps } from '../RunRoute.type';

const ClockedCard = ({ card, timer }: ClockedCardProps) => {
  const t = useT();
  const { real, game } = useRunTimes(timer);
  const clocked = useMemo(() => ({ ...card, clock: { large: real, small: t('widgets:timer.gameTime', { time: game }) } }), [card, real, game, t]);
  return <StreamCard card={clocked} />;
};

export { ClockedCard };
