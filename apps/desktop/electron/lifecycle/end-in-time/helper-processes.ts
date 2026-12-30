/* @layer electron-main @kind logic */
import { app } from 'electron';

const known = new Set<number>();

const add = (): void => {
  for (const { pid } of app.getAppMetrics()) {
    if (pid !== process.pid) known.add(pid);
  }
};

const note = (): void => {
  known.clear();
  add();
};

const endOne = (pid: number): void => {
  try {
    process.kill(pid, 'SIGKILL');
  } catch {
    known.delete(pid);
  }
};

const end = (): void => [...known].forEach(endOne);

const helperProcesses = { add, note, end };

export { helperProcesses };
