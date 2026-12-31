/* @layer bridge-wasm @kind logic */
const canCopyHeights = (gl: WebGL2RenderingContext): boolean => (gl.getExtension('EXT_color_buffer_float') ?? gl.getExtension('EXT_color_buffer_half_float')) !== null;

export { canCopyHeights };
