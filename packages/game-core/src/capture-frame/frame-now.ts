/* @layer bridge-wasm @kind logic */
const frameNow = (): number => Number(document.timeline.currentTime ?? 0);

export { frameNow };
