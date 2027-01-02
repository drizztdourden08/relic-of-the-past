/* @layer renderer-components @kind logic */
const performanceWindow = (add: (record: object) => void, gpuTimes: () => object = () => ({})) => {
  let gaps: number[] = [];
  let longest = 0;
  let slow = 0;
  let elapsed = 0;
  let worst: object | undefined;
  const finish = (): void => {
    if (!gaps.length) return;
    const samples = gaps.length;
    gaps.sort((a, b) => a - b);
    add({ ...worst, kind: 'sample', ...gpuTimes(), samples, fps: 1000 * samples / elapsed, p95Ms: gaps[Math.ceil(samples * 0.95) - 1], slowFrames: slow });
    if (slow) add({ ...worst, kind: 'frame-drop', slowFrames: slow });
    gaps = [];
    worst = undefined;
    elapsed = longest = slow = 0;
  };
  const push = (gap: number, snapshot: () => object): void => {
    if (gap <= 0) { finish(); return; }
    gaps.push(gap);
    elapsed += gap;
    if (gap >= 25) slow++;
    if (gap > longest) {
      longest = gap;
      worst = snapshot();
    }
    if (elapsed >= 1000 || gaps.length >= 512) finish();
  };
  return { push, finish };
};

export { performanceWindow };
