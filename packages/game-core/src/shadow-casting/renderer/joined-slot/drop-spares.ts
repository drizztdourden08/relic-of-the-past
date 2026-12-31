/* @layer bridge-wasm @kind logic */
import type { Layer } from '../../gl-passes';
import type { JoinedSlot } from './joined-slot.type';

const dropSpares = (gl: WebGL2RenderingContext, slot: JoinedSlot): void => {
  const layers: Layer[] = [...[...slot.spares.values()].flat(), ...[...(slot.ahead?.copies.values() ?? [])].map(({ copy }) => copy)];
  for (const { framebuffer, texture } of layers) {
    gl.deleteFramebuffer(framebuffer);
    gl.deleteTexture(texture);
  }
  slot.spares.clear();
  slot.ahead = null;
};

export { dropSpares };
