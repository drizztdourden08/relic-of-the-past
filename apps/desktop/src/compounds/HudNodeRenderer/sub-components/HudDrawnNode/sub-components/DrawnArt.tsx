/* @layer renderer-hud @kind component */
import type { DrawnPartProps } from '../HudDrawnNode.type';
import { BarArt } from './BarArt';
import { ClockArt } from './ClockArt';
import { ControllerArt } from './ControllerArt';
import { HeroArt } from './HeroArt';
import { LinkArt } from './LinkArt';
import { MapArt } from './MapArt';
import { MapSignArt } from './MapSignArt';
import { PlainArt } from './PlainArt';
import { SnapshotArt } from './SnapshotArt';

const DrawnArt = ({ placed, surface }: DrawnPartProps) => {
  const { node } = placed;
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
  return <PlainArt {...part} />;
};

export { DrawnArt };
