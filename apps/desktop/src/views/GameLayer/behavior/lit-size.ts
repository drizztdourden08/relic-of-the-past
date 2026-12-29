/* @layer renderer-components @kind logic */
const litSize = (canvas: HTMLCanvasElement, longestSide: number): { width: number; height: number } => {
  const { clientWidth, clientHeight } = canvas;
  const wanted = window.devicePixelRatio;
  const scale = Math.min(wanted, longestSide / Math.max(1, clientWidth, clientHeight));
  return { width: Math.max(1, Math.round(clientWidth * scale)), height: Math.max(1, Math.round(clientHeight * scale)) };
};

export { litSize };
