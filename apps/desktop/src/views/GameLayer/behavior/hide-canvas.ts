/* @layer renderer-components @kind logic */
const hideCanvas = (canvas: HTMLCanvasElement, isHidden: boolean): void => {
  if (canvas.hidden !== isHidden) canvas.hidden = isHidden;
};

export { hideCanvas };
