/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { GROUND_TILE } from '../HudLayoutEditor.constants';
import { TILE } from './EditorStage.constants';
import type { StageBackdropProps } from './StageBackdrop.type';

const StageBackdrop = (props: StageBackdropProps) => {
  const { ground, spritesBase, scale, showGrid } = props;
  const tile = GROUND_TILE * scale;

  return (
    <>
      {ground && (
        <Box
          className="hud-editor-stage__ground"
          style={{ backgroundImage: `url("${spritesBase}${ground}.png")`, backgroundSize: `${tile}px ${tile}px` }}
        />
      )}
      {showGrid && (
        <Box className="hud-editor-stage__grid" style={{ backgroundSize: `${TILE * scale}px ${TILE * scale}px` }} />
      )}
    </>
  );
};

export { StageBackdrop };
