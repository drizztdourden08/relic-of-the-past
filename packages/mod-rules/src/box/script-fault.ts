/* @layer packages @kind logic */
import type { CountedEngine } from '../engine/engine.type';
import { openEngine } from '../engine/open-engine';
import { RuleError } from '../engine/rule-error';
import { READING, SYNTAX_FAULT } from './script-fault.constants';
import type { ScriptFault } from './script-fault.type';

const scriptFault = ({ module }: CountedEngine, file: string, code: string): ScriptFault | null => {
  try {
    const engine = openEngine(module, READING.steps, { memoryBytes: READING.memoryBytes });
    engine.free(engine.evaluate(code, file, 'read-module'));
    return null;
  } catch (error) {
    if (!(error instanceof RuleError) || !error.message.startsWith(SYNTAX_FAULT)) return null;
    return { text: error.message, line: error.line };
  }
};

export { scriptFault };
