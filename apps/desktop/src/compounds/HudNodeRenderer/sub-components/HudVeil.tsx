/* @layer renderer-hud @kind component */
import { resolveValue } from '@rotp/hud';
import type { HudMenuVeil } from '@rotp/hud';
import { HudBox } from '../../../primitives/HudBox';
import { backgroundCss } from '../behavior/background-css';
import type { StyleScope } from '../behavior/hud-node-style.type';

const HudVeil = ({ veil, scope, scale }: { veil: HudMenuVeil; scope: StyleScope; scale: number }) => {
  const blur = resolveValue(veil.blur ?? 0, scope) * scale;

  return (
    <>
      {blur > 0 && <HudBox layout="overlay" style={{ backdropFilter: `blur(${blur}px)` }} />}
      <HudBox
        layout="overlay"
        style={{ opacity: resolveValue(veil.opacity ?? 1, scope), ...backgroundCss(veil.paint, scope) }}
      />
    </>
  );
};

export { HudVeil };
