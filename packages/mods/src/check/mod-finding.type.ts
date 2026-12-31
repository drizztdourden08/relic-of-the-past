/* @layer packages @kind types */
import type { CountedEngine } from '@rotp/mod-rules';
import type { ModProblem } from '../manifest/mod-problem.type';
import type { JsonReason } from './json/json-places.type';

type MusicFault = 'file' | 'sound' | 'track' | 'mode';

type NameKind = 'setting' | 'value' | 'page' | 'message' | 'text' | 'line' | 'room' | 'person' | 'item';

type FindingProblem =
  | ModProblem
  | { kind: 'json-syntax'; reason: JsonReason; detail: string }
  | { kind: 'missing-field'; field: string }
  | { kind: 'unknown-field'; field: string }
  | { kind: 'bad-value'; field: string; detail: string }
  | { kind: 'bad-picture'; detail: string }
  | { kind: 'unknown-page'; detail: string }
  | { kind: 'unknown-target'; detail: string }
  | { kind: 'palette-fault'; target: string; detail: string }
  | { kind: 'spawn-refused'; detail: string }
  | { kind: 'music-fault'; what: MusicFault; detail: string }
  | { kind: 'script-syntax'; detail: string }
  | { kind: 'script-import'; detail: string }
  | { kind: 'script-export'; detail: string }
  | { kind: 'page-uses-app' }
  | { kind: 'app-uses-page'; detail: string }
  | { kind: 'net-not-asked'; detail: string }
  | { kind: 'web-closed'; detail: string }
  | { kind: 'action-not-heard'; detail: string }
  | { kind: 'unknown-call'; detail: string }
  | { kind: 'unknown-key'; what: NameKind; detail: string }
  | { kind: 'rules-load'; detail: string }
  | { kind: 'rules-unknown'; detail: string }
  | { kind: 'rules-not-asked'; detail: string }
  | { kind: 'rules-not-there'; detail: string }
  | { kind: 'rules-no-sprites' }
  | { kind: 'rules-stop'; hook: string; detail: string }
  | { kind: 'rules-heavy'; steps: number; most: number }
  | { kind: 'text-missing'; language: string; detail: string }
  | { kind: 'text-unknown'; detail: string }
  | { kind: 'text-not-string'; detail: string }
  | { kind: 'text-language'; detail: string }
  | { kind: 'text-not-listed'; detail: string }
  | { kind: 'line-unused'; detail: string }
  | { kind: 'off-floor'; detail: string };

type FindingLevel = 'error' | 'warning';

interface ModFinding {
  level: FindingLevel;
  file: string;
  line?: number;
  problem: FindingProblem;
}

type ModFileMap = ReadonlyMap<string, Uint8Array>;

interface CheckOptions { engine?: CountedEngine }

export type { CheckOptions, FindingLevel, FindingProblem, ModFileMap, ModFinding, MusicFault, NameKind };
