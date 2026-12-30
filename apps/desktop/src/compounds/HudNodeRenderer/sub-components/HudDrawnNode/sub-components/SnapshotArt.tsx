/* @layer renderer-hud @kind component */
import { resolveValue } from '@rotp/hud';
import { HudImage } from '../../../../../primitives/HudImage';
import type { PartProps } from '../HudDrawnNode.type';
import { ArtBox } from './ArtBox';

const SnapshotArt = ({ spec, placed, surface }: PartProps<'snapshot'>) => {
  const { menu, dataScope } = surface;
  if (!menu?.snapshot) return null;
  const light = 1 - Math.min(1, Math.max(0, resolveValue(spec.dim ?? 0, dataScope)));

  return (
    <ArtBox placed={placed} surface={surface}>
      <HudImage
        src={menu.snapshot} alt="" block pixelated
        style={{ width: '100%', height: '100%', objectFit: 'cover', filter: `brightness(${light})` }}
      />
    </ArtBox>
  );
};

export { SnapshotArt };
