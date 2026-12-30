/* @layer renderer-lib @kind types */
import type { FileStore } from '@drizztdourden08/brock-core';
import type { RaceSetupCalls } from '@rotp/run-proof';

type ReadVerb = 'readBytes' | 'readText' | 'list' | 'exists' | 'stat';

interface SetupJob {
  kind: 'job';
  profile: Profile;
  own: Readonly<Record<string, unknown>>;
  assets: Uint8Array;
  core: ArrayBuffer;
}

interface FileAsk {
  kind: 'ask';
  id: number;
  verb: ReadVerb;
  path: string;
}

interface FileAnswer {
  kind: 'file';
  id: number;
  value: Awaited<ReturnType<FileStore[ReadVerb]>>;
}

type SetupAnswer = { kind: 'setup'; ok: true; setup: RaceSetupCalls } | { kind: 'setup'; ok: false; error: string };

export type { FileAnswer, FileAsk, ReadVerb, SetupAnswer, SetupJob };
