/* @layer renderer-components @kind hook */
import { use } from 'react';
import { fillInputs } from '@rotp/hud';
import { PartSlotsContext } from './part-slots.constants';

const useSampledFormula = (expr: string | null): string | null => {
  const slots = use(PartSlotsContext);
  if (!slots || expr === null) return expr;
  const filled = fillInputs(expr, slots.samples);
  return typeof filled === 'string' || typeof filled === 'number' ? String(filled) : expr;
};

export { useSampledFormula };
