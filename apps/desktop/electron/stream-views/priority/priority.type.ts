/* @layer electron-main @kind types */
interface PriorityDeps {
  supported: boolean;
  processIds: () => readonly number[];
  read: (pid: number) => number;
  write: (pid: number, priority: number) => void;
  log: (message: string, level?: 'info' | 'warn' | 'error') => void;
}

interface StreamPriority {
  allow: (allowed: boolean) => void;
  watch: (openPages: number) => void;
}

export type { PriorityDeps, StreamPriority };
