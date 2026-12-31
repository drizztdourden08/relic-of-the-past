/* @layer renderer-components @kind logic */
import type { EffectCanvases } from '../sub-components/GameLayerCanvases.type';
import type { WantedEffects } from './effects-wanted.type';

const shownCanvases = ({ hasLight, hasGround, hasSeasons, hasWater, hasWeather }: WantedEffects, refs: EffectCanvases): Partial<EffectCanvases> => ({
  shadowCanvasRef: hasLight ? refs.shadowCanvasRef : undefined,
  groundCanvasRef: hasGround ? refs.groundCanvasRef : undefined,
  seasonCanvasRef: hasSeasons ? refs.seasonCanvasRef : undefined,
  waterCanvasRef: hasWater ? refs.waterCanvasRef : undefined,
  weatherCanvasRef: hasWeather ? refs.weatherCanvasRef : undefined,
});

export { shownCanvases };
