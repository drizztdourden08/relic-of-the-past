/* @layer renderer-hud @kind component */
import { stateFor } from '@rotp/game-data';
import { HudBox } from '../../../../primitives/HudBox';
import { PauseHeroPortrait, POSE_ORIGIN } from '../../../../compounds/PauseHeroPortrait';
import { useHeroAnchor } from '../../behavior/useHeroAnchor';
import { useHeroIdle } from '../../behavior/useHeroIdle';
import { useHeroWearing } from '@app/game/player-sheet/useHeroWearing';
import { heroSpot } from './behavior/hero-spot';
import type { PauseHeroLayerProps } from './PauseHeroLayer.type';

const PauseHeroLayer = (props: PauseHeroLayerProps) => {
  const { active, hero, view, scale, counterTransform, transition } = props;

  const { sheet, row } = useHeroWearing();
  const pose = useHeroIdle(active);
  const anchor = useHeroAnchor(active && hero === 'in-place');
  const spot = heroSpot(hero, anchor, view);

  const state = stateFor(pose.action);
  const px = (n: number): number => n * scale;
  const ready = active && spot !== null && sheet !== null && row !== null;

  return (
    <HudBox
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        transform: counterTransform,
        transition,
      }}
    >
      {ready && (
        <HudBox
          className="pause-hero"
          style={{
            position: 'absolute',
            left: px(spot.origin.x + (pose.offsetX - POSE_ORIGIN.x) * spot.zoom),
            top: px(spot.origin.y + (pose.offsetY - POSE_ORIGIN.y) * spot.zoom),
          }}
        >
          <PauseHeroPortrait
            sheet={sheet}
            row={row}
            state={state}
            facing={pose.facing}
            frame={pose.frame}
            zoom={spot.zoom}
            scale={scale}
          />
        </HudBox>
      )}
    </HudBox>
  );
};

export { PauseHeroLayer };
