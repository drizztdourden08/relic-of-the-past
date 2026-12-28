/* @layer renderer-app @kind component */
import { useMemo } from 'react';
import type { InputDisplay } from '@app/input-display';
import { DEFAULT_PREFS, LiveView } from '@app/views/ControlsWidget';
import type { ControlsPrefs } from '@app/views/ControlsWidget';
import { WholePage } from '../../parts/WholePage';
import { useStreamStore } from '../../store/useStreamStore';
import type { RoutePageProps } from '../../stream.type';
import { LEAST_ROOM } from './ControlsRoute.constants';
import './ControlsRoute.css';

const ControlsRoute = ({ options }: RoutePageProps) => {
  const live = useStreamStore((s) => s.slices.input?.live);
  const setup = useStreamStore((s) => s.slices.mapping?.setup);
  const display = useMemo(() => ({ ...setup, ...live }) as InputDisplay, [setup, live]);
  const prefs = useMemo(() => ({ ...DEFAULT_PREFS, ...options }) as ControlsPrefs, [options]);
  if (!live || !setup) return null;

  return (
    <WholePage least={LEAST_ROOM[prefs.view]}>
      <LiveView display={display} prefs={prefs} />
    </WholePage>
  );
};

export { ControlsRoute };
