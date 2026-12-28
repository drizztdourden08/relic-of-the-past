/* @layer renderer-lib @kind types */
import type { KeyboardTarget } from '@drizztdourden08/tessera/composites';
import type { ShortcutKey } from '@drizztdourden08/tessera/primitives';

interface KeySpot { x: number; y: number; w: number; h: number }

interface KeyPlace extends KeySpot { code: string; target: KeyboardTarget; cap: ShortcutKey }

interface KeyRowDef { x: number; y: number; keys: string }

interface AxisSpan { at: number; size: number }

interface KeySetPlan { keys: readonly KeyPlace[]; columns: number; rows: number }

export type { AxisSpan, KeyPlace, KeyRowDef, KeySetPlan, KeySpot };
