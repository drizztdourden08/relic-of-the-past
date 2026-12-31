/* @layer renderer-components @kind logic */
import type { EffectCanvases } from '../sub-components/GameLayerCanvases.type';
import type { WantedEffects } from './effects-wanted.type';

const shownCanvases = ({ hasLight, hasGround, hasSeasons, hasWater, hasWeather, hasHoles, hasCover }: WantedEffects, refs: EffectCanvases): Partial<EffectCanvases> => ({
  shadowCanvasRef: hasLight ? refs.shadowCanvasRef : undefined,
  groundCanvasRef: hasGround ? refs.groundCanvasRef : undefined,
  holesCanvasRef: hasHoles ? refs.holesCanvasRef : undefined,
  seasonCanvasRef: hasSeasons ? refs.seasonCanvasRef : undefined,
  snowCanvasRef: hasSeasons ? refs.snowCanvasRef : undefined,
  snowfallCanvasRef: hasSeasons ? refs.snowfallCanvasRef : undefined,
  waterCanvasRef: hasWater ? refs.waterCanvasRef : undefined,
  weatherCanvasRef: hasWeather ? refs.weatherCanvasRef : undefined,
  coverCanvasRef: hasCover ? refs.coverCanvasRef : undefined,
});

export { shownCanvases };
