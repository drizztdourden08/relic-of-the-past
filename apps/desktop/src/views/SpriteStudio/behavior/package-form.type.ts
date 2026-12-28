/* @layer renderer-components @kind types */
import type { StudioPackageRequest } from '../SpriteStudio.type';

type PackageFields = Pick<StudioPackageRequest, 'name' | 'author' | 'license'>;

export type { PackageFields };
