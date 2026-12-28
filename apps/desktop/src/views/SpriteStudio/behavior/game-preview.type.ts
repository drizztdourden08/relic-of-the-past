/* @layer renderer-components @kind types */
import type { PackPreviewResult, SpriteStudioHost, StudioEntry, StudioPack } from '../SpriteStudio.type';

type GamePreviewParams = { startPreview: SpriteStudioHost['startPreview']; pack: StudioPack; entry: StudioEntry };

type PreviewSource = 'pack' | 'game';

type PreviewFailure = Extract<PackPreviewResult, { ok: false }>['failure'];

export type { GamePreviewParams, PreviewFailure, PreviewSource };
