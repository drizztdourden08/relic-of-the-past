/* @layer renderer-components @kind logic */
let queue: Promise<unknown> = Promise.resolve();

const queueSetJob = <Result>(job: () => Promise<Result>): Promise<Result> => {
  const run = queue.then(job);
  queue = run.catch(() => null);
  return run;
};

export { queueSetJob };
