/* @layer renderer-hud @kind logic */
const nameFont = ({ canvas }: CanvasRenderingContext2D, tall: number): string => `600 ${tall}px ${getComputedStyle(canvas).fontFamily}`;

export { nameFont };
