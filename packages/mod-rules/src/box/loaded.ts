/* @layer packages @kind logic */
import type { Engine } from '../engine/engine.type';
import { RuleError } from '../engine/rule-error';
import { STEPS_TO_LOAD } from './box-limits.constants';

const loaded = <T>(engine: Engine, load: () => T): T => {
  try {
    return load();
  } catch (error) {
    if (engine.stepsLeft() < 0) throw new RuleError(`rules.js took more than ${STEPS_TO_LOAD} steps to load.`);
    throw error;
  }
};

export { loaded };
