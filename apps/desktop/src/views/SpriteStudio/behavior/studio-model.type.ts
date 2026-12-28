/* @layer renderer-components @kind types */
import type { useSpriteStudio } from './useSpriteStudio';

type StudioModel = ReturnType<typeof useSpriteStudio>;

type StudioScreenProps = { model: StudioModel };

export type { StudioModel, StudioScreenProps };
