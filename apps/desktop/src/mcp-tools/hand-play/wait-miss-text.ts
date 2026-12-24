/* @layer renderer-app @kind logic */
interface WaitMiss {
  condition: string;
  frames: number;
  limit: number;
}

const waitMissText = ({ condition, frames, limit }: WaitMiss): string => (frames >= limit
  ? `${condition} did not hold within ${limit} frames`
  : `${condition} does not hold yet after ${frames} of ${limit} frames, and the time of one call is over: call again with `
    + `frames:${limit - frames} to wait on`);

export { waitMissText };
