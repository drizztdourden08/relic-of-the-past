/* @layer shared-types @kind types */
import type { ShadowCastingProject } from '@rotp/game-core';
import type { SimRunConfig } from '@rotp/navigation';
import type {
  DebugCaptureDeleteSessionResult, DebugCaptureFinalizeInput, DebugCaptureFinalizeResult, DebugCaptureSessionSummary,
} from '@app/debug-report';
import type { EntityKind } from '@rotp/game-data';
import type { PassResult, Recommendation, RecommendationPassRequest } from '../recommendation-contract.type';
import type { EventLogEntry } from '../event-log-entry.type';
import type { TestArgs } from '../test-args.type';
import type { InvokeResult } from './invoke-result.type';

interface DevToolsInvokeContract {
  'recommendations:load': (kind: EntityKind) => Promise<readonly Recommendation[]>;
  'recommendations:applyPass': (pass: RecommendationPassRequest) => Promise<PassResult>;
  'recommendations:decide': (kind: EntityKind, id: string,
    state: 'accepted' | 'dismissed') => Promise<readonly Recommendation[]>;

  'performance:append': (input: { profileId: string; records: readonly object[] }) => Promise<InvokeResult>;
  'performance:openFolder': (profileId: string) => Promise<InvokeResult>;

  'test:getArgs': () => Promise<TestArgs>;
  'eventLog:append': (event: EventLogEntry) => Promise<InvokeResult>;

  'debug:getDumpLayersSlot': () => Promise<number | null>;
  'debug:getHoverTile': () => Promise<{ col: number; row: number } | null>;
  'debug:dumpLayers': (data: unknown) => Promise<string>;
  'debug:getDumpNavSlot': () => Promise<number | string | null>;
  'debug:dumpNav': (data: unknown) => Promise<string>;
  'debug:getSimRunConfig': () => Promise<SimRunConfig | null>;
  'debug:writeSimRun': (data: unknown) => Promise<string>;

  'sim:appendLog': (args: { runId: string; line: string }) => Promise<InvokeResult>;
  'sim:openLog': (args: { runId: string }) => Promise<InvokeResult>;

  'shadow-casting:load': () => Promise<ShadowCastingProject>;
  'shadow-casting:save': (data: ShadowCastingProject) => Promise<{ success: boolean }>;

  'debug-capture:finalizeSession': (input: DebugCaptureFinalizeInput) => Promise<DebugCaptureFinalizeResult>;
  'debug-capture:listSessions': (input: { profileId: string }) => Promise<DebugCaptureSessionSummary[]>;
  'debug-capture:deleteSession': (input: { profileId: string; sessionKey: string }) => Promise<DebugCaptureDeleteSessionResult>;
}

export type { DevToolsInvokeContract };
