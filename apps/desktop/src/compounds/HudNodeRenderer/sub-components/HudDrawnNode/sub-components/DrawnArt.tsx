/* @layer renderer-hud @kind component */
import { HudNodeArt } from '../../HudNodeArt';
import type { DrawnPartProps } from '../HudDrawnNode.type';
import { BarArt } from './BarArt';
import { ClockArt } from './ClockArt';
import { ControllerArt } from './ControllerArt';
import { HeroArt } from './HeroArt';
import { LinkArt } from './LinkArt';
import { MapArt } from './MapArt';
import { MapSignArt } from './MapSignArt';
import { SnapshotArt } from './SnapshotArt';

const DrawnArt = ({ placed, surface }: DrawnPartProps) => {
  const { node, rect, scale: unit } = placed;
  if (node.kind !== 'element') return null;
  const { element: spec } = node;
  const part = { placed, surface };

  if (spec.type === 'bar') return <BarArt {...part} spec={spec} />;
  if (spec.type === 'link') return <LinkArt {...part} spec={spec} />;
  if (spec.type === 'hero') return <HeroArt {...part} spec={spec} />;
  if (spec.type === 'controller') return <ControllerArt {...part} spec={spec} />;
  if (spec.type === 'map') return <MapArt {...part} spec={spec} />;
  if (spec.type === 'map-sign') return <MapSignArt {...part} spec={spec} />;
  if (spec.type === 'clock') return <ClockArt {...part} spec={spec} />;
  if (spec.type === 'snapshot') return <SnapshotArt {...part} spec={spec} />;

  const { scale, content, spritesBase, dataScope, words, menu } = surface;
  return (
    <HudNodeArt
      placed={placed} scale={scale} content={content} spritesBase={spritesBase} dataScope={dataScope}
      words={words} pressGlyph={menu?.pressGlyph} room={{ w: rect.w / unit, h: rect.h / unit }}
    />
  );
};

export { DrawnArt };
