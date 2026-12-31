/* @layer renderer-components @kind component */
import { HudBox } from '@app/primitives/HudBox';
import { useHudViewport } from '@app/views/HudLayoutView/behavior/useHudViewport';
import type { ModHudPictureProps } from '../ModHud.type';
import { ModPieces } from './ModPieces';

const ModHudPicture = (props: ModHudPictureProps) => {
  const { pieces, values } = props;
  const { containerRef, scale, view, isMeasured } = useHudViewport();
  const owners = [...new Set(pieces.map(({ modId }) => modId))];

  return (
    <HudBox ref={containerRef} style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      {isMeasured && owners.map((id) => (
        <ModPieces key={id} viewport={{ scale, view }} values={values[id] ?? {}} pieces={pieces.flatMap(({ modId, piece }) => (modId === id ? [piece] : []))} />
      ))}
    </HudBox>
  );
};

export { ModHudPicture };
