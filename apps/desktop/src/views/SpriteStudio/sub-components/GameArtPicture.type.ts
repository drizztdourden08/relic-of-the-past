/* @layer renderer-components @kind types */
import type { TargetTileProps } from './TargetTile.type';

type GameArtPictureProps = Pick<TargetTileProps, 'entry' | 'game' | 'building'> & { label: string };

export type { GameArtPictureProps };
