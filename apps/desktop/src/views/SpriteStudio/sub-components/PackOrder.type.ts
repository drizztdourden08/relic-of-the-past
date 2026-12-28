/* @layer renderer-components @kind types */
import type { StudioPack } from '../SpriteStudio.type';
import type { PackListProps } from './PackList.type';

type PackOrderProps = Pick<PackListProps, 'packs' | 'onMove' | 'onRemove'> & { chosen: StudioPack };

export type { PackOrderProps };
