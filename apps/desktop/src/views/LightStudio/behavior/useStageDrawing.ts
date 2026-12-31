/* @layer renderer-hooks @kind hook */
import { useEffect } from 'react';
import { createShadowRenderer, STILL_FRAME } from '@rotp/game-core';
import type { ShadowRenderer } from '@rotp/game-core';
import { useLightStageStore } from '@app/stores/light-stage-store';
import { drawStageMarks } from './draw-stage-marks';
import { stageView } from './stage-view';
import { workLight } from './work-light';
import type { StageScreen } from './stage-screen.type';
import type { StudioModel } from './light-studio.type';

const drawLight = (renderer: ShadowRenderer, model: StudioModel, size: { width: number; height: number }, time: number): void => {
  const { view } = useLightStageStore.getState();
  if (!model.mood) return;
  const { width, height } = model.shot.pixels;
  renderer.resize(size.width, size.height);
  renderer.render({
    ...STILL_FRAME,
    picture: model.shot.picture, pictureBox: [-view.left, -view.top, width, height],
    view: { width: size.width / view.zoom, height: size.height / view.zoom },
    places: [{ left: view.left, top: view.top, home: [0, 0], casts: [], fires: [] }], mask: null, mood: workLight(model.mood), time, strength: model.project.strength,
  });
};

const showScene = (renderer: ShadowRenderer, model: StudioModel, drawn: { scene: StudioModel['scene'] | null }): void => {
  if (drawn.scene === model.scene) return;
  drawn.scene = model.scene;
  renderer.setScenes([model.scene]);
};

const useStageDrawing = (screen: StageScreen): void => {
  const { boxRef, lightRef, marksRef, modelRef } = screen;

  useEffect(() => {
    const box = boxRef.current, light = lightRef.current, marks = marksRef.current;
    const renderer = light ? createShadowRenderer(light) : null;
    const drawn: { scene: StudioModel['scene'] | null } = { scene: null };
    let request = 0;
    const draw = (time: number): void => {
      request = requestAnimationFrame(draw);
      if (!box || !light || !marks) return;
      const model = modelRef.current;
      const size = { width: box.clientWidth, height: box.clientHeight };
      const stage = useLightStageStore.getState();
      if (size.width === 0) return;
      if (stage.view.zoom === 0) stage.setView(stageView.fit(size, model.shot.pixels));
      light.hidden = stage.picture !== 'light' || !renderer;
      if (renderer) {
        showScene(renderer, model, drawn);
        if (!light.hidden) drawLight(renderer, model, size, time);
      }
      drawStageMarks(marks, screen, size);
    };
    request = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(request);
      renderer?.dispose();
    };
  }, [boxRef, lightRef, marksRef, modelRef, screen]);
};

export { useStageDrawing };
