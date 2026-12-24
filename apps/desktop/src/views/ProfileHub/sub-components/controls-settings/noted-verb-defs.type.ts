/* @layer renderer-components @kind types */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { VerbDef } from '@drizztdourden08/brock-input/renderer';
import type { FunctionMapping } from '@rotp/features';
import type { ModernBindings, ModernScheme } from '@rotp/game-data';
import type { ClashNameOf } from './slot-clashes.type';

interface NotedVerbDefsArgs {
  defs: readonly VerbDef[];
  bindings: ModernBindings | null;
  scheme: ModernScheme;
  functions: readonly FunctionMapping[];
  nameOf: ClashNameOf;
  t: I18n['t'];
}

export type { NotedVerbDefsArgs };
