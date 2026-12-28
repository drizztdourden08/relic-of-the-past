/* @layer renderer-components @kind types */
import type { StudioExportRequest } from '../SpriteStudio.type';

type ExportFields = Pick<StudioExportRequest, 'name' | 'author' | 'version' | 'license' | 'description'>;

export type { ExportFields };
