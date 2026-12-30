/* @layer bridge-wasm @kind logic */
import { fitLayer } from '../gl-passes';
import type { GlPass, PassRun, PassTarget } from '../gl-passes';
import { drawSoft } from './draw-soft';
import type { GapInputs } from './frame-light.type';
import { gapInputs } from './gap-inputs';
import { meetingSides } from './meeting-sides';
import { pictureInputs } from './picture-inputs';
import { LIT_SCALE, NO_GAP } from './renderer.constants';
import { placeScissor } from './place-scissor';
import type { Renderer } from './renderer-state.type';
import type { LightFrame, PictureLight, ShownPlace } from './renderer.type';
import { setCrossing } from './set-crossing';
import { setGapBlend } from './set-gap-blend';

const drawPicture = (renderer: Renderer, frame: LightFrame, shown: readonly ShownPlace[], light: PictureLight): void => {
  const { gl, layers, passes } = renderer;
  const { width, height } = frame.view;
  const small = layers.small = fitLayer(gl, layers.small, Math.round(width), Math.round(height));
  const target = { framebuffer: null, width: gl.drawingBufferWidth, height: gl.drawingBufferHeight };
  const parts = shown.map((part) => {
    const inputs = pictureInputs(renderer, frame, part, light);
    return { part, inputs: { ...inputs, vectors: { ...inputs.vectors, u_meets: meetingSides(part, shown.find((other) => other !== part)) } } };
  });
  const [first, second] = parts, isCrossing = frame.goesOn === true && first?.part.isGone === false && second?.part.isGone === false;
  const draw = (pass: GlPass, to: PassTarget, isFlipped: boolean, textures: Record<string, WebGLTexture>): void => {
    const run = ({ inputs }: (typeof parts)[number], gap: GapInputs, scissor?: PassRun['scissor']): void => pass.run({
      ...inputs, target: to, isFlipped, scissor, box: [0, 0, width, height], textures: { ...inputs.textures, ...textures },
      floats: { ...inputs.floats, ...gap.floats, u_zoom: to.width / width }, vectors: { ...inputs.vectors, ...gap.vectors },
    });
    for (const [at, shownPart] of parts.entries()) {
      const scissor = at === 0 ? undefined : placeScissor(shownPart.part, frame, to, isFlipped);
      if (scissor === null) continue;
      setCrossing(gl, at === 0 ? 1 : shownPart.part.share);
      run(shownPart, NO_GAP, scissor);
    }
    if (isCrossing && first && second) {
      setGapBlend(gl);
      run(second, gapInputs(second.part, first.part));
    }
    setCrossing(gl, 1);
  };
  draw(passes.small, small, false, {});
  if (passes.lit) draw(passes.lit, layers.lit = fitLayer(gl, layers.lit, Math.round(width * LIT_SCALE), Math.round(height * LIT_SCALE)), false, {});
  const { soft, glow } = drawSoft(renderer, small);
  draw(passes.picture, target, true, { u_soft: soft.texture, u_glow: glow.texture });
};

export { drawPicture };
