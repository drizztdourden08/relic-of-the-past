/* @layer packages @kind logic */
import { scriptFault } from '@rotp/mod-rules';
import type { CountedEngine } from '@rotp/mod-rules';
import { textIn } from '../json/text-in';
import type { ModFileMap, ModFinding } from '../mod-finding.type';

const syntaxFindings = (files: ModFileMap, engine: CountedEngine, rules: string | undefined): ModFinding[] =>
  [...files.keys()].filter((file) => file.endsWith('.js') && file !== rules).flatMap((file): ModFinding[] => {
    const fault = scriptFault(engine, file, textIn(files, file) ?? '');
    return fault === null ? [] : [{ level: 'error', file, line: fault.line ?? undefined, problem: { kind: 'script-syntax', detail: fault.text } }];
  });

export { syntaxFindings };
