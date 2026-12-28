/* @layer renderer-app @kind component */
import { useMemo } from 'react';
import { WholePage } from '../../parts/WholePage';
import { useStreamStore } from '../../store/useStreamStore';
import type { RoutePageProps } from '../../stream.type';
import { TIMER_ROOM } from './TimerRoute.constants';
import { TimerBoard } from './sub-components/TimerBoard';
import './TimerRoute.css';

const TimerRoute = ({ options }: RoutePageProps) => {
  const timer = useStreamStore((s) => s.slices.timer);
  const rows = Math.min(Number(options.rows), timer?.rows.length ?? 0);
  const least = useMemo(() => ({ width: TIMER_ROOM.width, height: TIMER_ROOM.clock + rows * TIMER_ROOM.row }), [rows]);
  if (!timer || timer.status === 'off' || timer.status === 'none') return null;

  return (
    <WholePage least={least}>
      <TimerBoard timer={timer} clock={options.clock === 'game' ? 'game' : 'real'} rows={rows} />
    </WholePage>
  );
};

export { TimerRoute };
