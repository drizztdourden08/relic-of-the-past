/* @layer bridge-wasm @kind logic */
const webglReady = (): boolean => {
  const gl = document.createElement('canvas').getContext('webgl');
  if (!gl || gl.isContextLost()) return false;
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return true;
};

export { webglReady };
