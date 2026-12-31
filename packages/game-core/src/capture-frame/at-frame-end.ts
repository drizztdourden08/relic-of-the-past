/* @layer bridge-wasm @kind logic */
const atFrameEnd = (call: () => void): void => {
  setTimeout(() => { requestAnimationFrame(call); }, 0);
};

export { atFrameEnd };
