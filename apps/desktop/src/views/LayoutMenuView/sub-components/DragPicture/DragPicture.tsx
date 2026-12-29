/* @layer renderer-hud @kind component */
import { HudBox } from '../../../../primitives/HudBox';
import { nodeIdsOf } from '../../../HudLayoutView/behavior/node-ids-of';
import type { DragPictureProps } from './DragPicture.type';
import './DragPicture.css';

const DragPicture = ({ drag, placed, children }: DragPictureProps) => {
  const held = drag && placed.find(({ id }) => id === drag.from);
  if (!drag || !held) return null;
  const own = new Set(nodeIdsOf(held.node));

  return (
    <HudBox className="drag-picture">
      {children(placed.filter(({ id }) => own.has(id)), { x: -drag.by.x, y: -drag.by.y })}
    </HudBox>
  );
};

export { DragPicture };
