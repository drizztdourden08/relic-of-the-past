/* @layer renderer-components @kind types */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { HudShapeKind, HudShapeSpec, Value } from '@rotp/hud';

type ShapeLook = 'glossy' | 'flat' | 'picture';

type ShapeColorKey = 'fill' | 'empty' | 'rim';

type ShapeColors = Record<ShapeColorKey, string>;

interface ShapeOutlineStep { from: number; color: string }

interface ShapeOutline { width: Value; steps: ShapeOutlineStep[]; of?: Value; rimWidth?: Value }

type ShapeSpec = HudShapeSpec & { look?: ShapeLook; outline?: ShapeOutline; colors?: ShapeColors };

interface ShapeContentProps {
  spec: ShapeSpec;
  onChange: (patch: Partial<ShapeSpec>) => void;
  scope: Readonly<Record<string, number>>;
  insideRepeat?: boolean;
}

interface NumberFieldDef<K extends string> {
  key: K;
  label: MessageKey;
  fallback: number;
  min: number;
  max: number;
  step: number;
}

interface ShapeNumberField extends NumberFieldDef<'fill' | 'armor' | 'bands'> {
  shape?: HudShapeKind;
  look?: ShapeLook;
}

type OutlineNumberField = NumberFieldDef<'width' | 'rimWidth' | 'of'>;

interface ShapeStepsProps {
  steps: readonly ShapeOutlineStep[];
  onChange: (steps: ShapeOutlineStep[]) => void;
}

export type {
  OutlineNumberField, ShapeColorKey, ShapeColors, ShapeContentProps, ShapeLook, ShapeNumberField,
  ShapeOutline, ShapeOutlineStep, ShapeStepsProps,
};
