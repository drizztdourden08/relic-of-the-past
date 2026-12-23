/* @layer shared-hud @kind types */
import type { HudInputKind, HudPart } from '../../types/hud-part';
import type { Issues } from '../validate-box';
import type { ReflowWarning } from '../validate-motion-warnings';

type Fields = Readonly<Record<string, unknown>>;

type PartTable = Readonly<Record<string, HudPart>>;

interface Visit { value: unknown; path: string }

interface PartScope { name: string; part: HudPart; given: Fields; path: string; outer: PartScope | null }

interface Place extends Visit { scope: PartScope | null }

interface PartUseRecord extends Fields { kind: 'element'; element: Fields }

interface UseSite { path: string; parts: PartTable; insidePart: boolean; issues: Issues }

interface GivenInput { kind: HudInputKind; value: unknown; path: string; insidePart: boolean }

interface ExpandPass { parts: PartTable; budget: { uses: number; values: number } }

interface PartsReading { plain: Record<string, unknown>; warnings: ReflowWarning[]; toSource: (issues: readonly string[]) => string[] }

export type {
  ExpandPass, Fields, GivenInput, PartScope, PartTable, PartUseRecord, PartsReading, Place, UseSite, Visit,
};
