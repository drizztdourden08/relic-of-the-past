/* @layer renderer-app @kind component */
import { useMemo } from 'react';
import { Box } from '@drizztdourden08/tessera/primitives';
import { DpadCross } from '@app/primitives/DpadCross';
import { useStreamStore } from '../../store/useStreamStore';
import { NO_IDS } from '../../stream.constants';
import type { RoutePageProps } from '../../stream.type';
import { FACE_KEYS, MIDDLE_KEYS, SHOULDER_KEYS } from './ControlsRoute.constants';
import { PadKeys } from './sub-components/PadKeys';
import './ControlsRoute.css';

const ControlsRoute = ({ options }: RoutePageProps) => {
  const held = useStreamStore((s) => s.slices.input?.pressed) ?? NO_IDS;
  const pressed = useMemo(() => new Set(held.map((name) => name.toLowerCase())), [held]);
  const cross = useMemo(
    () => ({ up: pressed.has('up'), down: pressed.has('down'), left: pressed.has('left'), right: pressed.has('right') }),
    [pressed],
  );

  return (
    <Box className="stream-pad" data-style={String(options.style)}>
      <DpadCross className="stream-pad__cross" pressed={cross} />
      <Box className="stream-pad__center">
        <PadKeys className="stream-pad__shoulders" keys={SHOULDER_KEYS} pressed={pressed} />
        <PadKeys className="stream-pad__middle" keys={MIDDLE_KEYS} pressed={pressed} />
      </Box>
      <PadKeys className="stream-pad__face" keys={FACE_KEYS} pressed={pressed} />
    </Box>
  );
};

export { ControlsRoute };
