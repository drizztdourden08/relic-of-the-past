/* @layer renderer-hud @kind component */
import { resolveValue } from '@rotp/hud';
import { HudBox } from '../../../../../primitives/HudBox';
import { backgroundCss } from '../../../behavior/background-css';
import { cornerCss } from '../../../behavior/corner-css';
import { radiusCss } from '../../../behavior/radius-css';
import { BAR_FLOW, FILL_EDGE } from '../HudDrawnNode.constants';
import type { PartProps } from '../HudDrawnNode.type';
import { barShares } from '../behavior/bar-shares';
import { borderInset } from '../behavior/border-inset';

const BarArt = ({ spec, placed, surface }: PartProps<'bar'>) => {
  const { dataScope: scope, scale } = surface;
  const { toward = 'right' } = spec;
  const { style } = placed.node;
  const unit = placed.scale * scale;
  const length = toward === 'up' || toward === 'down' ? 'height' : 'width';

  return (
    <HudBox
      style={{
        position: 'absolute', inset: borderInset(style, scope, unit),
        display: 'flex', flexDirection: BAR_FLOW[toward], gap: resolveValue(spec.gap ?? 0, scope) * unit,
      }}
    >
      {barShares(spec, scope).map((share, cell) => (
        <HudBox
          key={cell}
          style={{
            position: 'relative', flex: '1 1 0', overflow: 'hidden',
            ...radiusCss(style?.radius, scope, unit), ...cornerCss(style?.corner), ...backgroundCss(spec.track, scope),
          }}
        >
          <HudBox
            style={{ position: 'absolute', ...FILL_EDGE[toward], [length]: `${share * 100}%`, ...backgroundCss(spec.fill, scope) }}
          />
        </HudBox>
      ))}
    </HudBox>
  );
};

export { BarArt };
