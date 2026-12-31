/* @layer renderer-app @kind types */
import type { ModStop } from '@app/stores/mods-store';
import type { BoxBoot, BoxNote } from './box.type';

interface AppBoxInput {
  modId: string;
  boot: BoxBoot;
  answer: (method: string, args: readonly unknown[]) => Promise<unknown>;
  onStop: (stop: ModStop) => void;
  onFault: (detail: string) => void;
}

interface AppBox {
  tell: (note: BoxNote) => void;
  close: () => void;
}

export type { AppBox, AppBoxInput };
