/* @layer renderer-app @kind types */
import type { ModValues } from '@app/stores/mods-store';

interface BoxBoot {
  kind: 'app' | 'page';
  code: string;
  look: string;
  texts: Readonly<Record<string, string>>;
  settings: ModValues;
  dataVersion?: string | null;
}

interface BoxCall {
  id: number;
  method: string;
  args: readonly unknown[];
}

type BoxNote =
  | { kind: 'answer'; id: number; value?: unknown; error?: string }
  | { kind: 'setting'; key: string; value: unknown }
  | { kind: 'page'; page: string; value: unknown }
  | { kind: 'rules'; name: string; value: unknown }
  | { kind: 'action'; id: string }
  | { kind: 'ping' };

type FromBox = BoxCall | { ready: true } | { pong: true } | { fault: string; atStart: boolean } | { sent: unknown } | { escape: true };

interface BoxLine {
  tell: (note: BoxNote) => void;
  close: () => void;
}

export type { BoxBoot, BoxCall, BoxLine, BoxNote, FromBox };
