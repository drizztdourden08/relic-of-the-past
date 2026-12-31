/* @layer packages @kind logic */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { APP_CALLS } from '../reference/calls/app-calls.constants';
import { PAGE_CALLS } from '../reference/calls/page-calls.constants';
import { RULE_CALLS } from '../reference/calls/rule-calls.constants';
import { appCallsNow } from './app-calls-now';
import { pageCallsNow } from './page-calls-now';
import { refusedSpritesFault } from './refused-sprites-fault';
import { ruleCallsNow } from './rule-calls-now';
import { BOX_PAGE } from './check-entries.constants';

const differences = (what: string, now: readonly string[], entries: object): string[] => {
  const written = Object.keys(entries);
  return [
    ...now.filter((name) => !written.includes(name)).map((name) => `${what}: "${name}" exists and has no entry in the guide.`),
    ...written.filter((name) => !now.includes(name)).map((name) => `${what}: "${name}" has an entry in the guide and does not exist.`),
  ];
};

const checkEntries = async (root: string): Promise<string[]> => {
  const page = readFileSync(join(root, BOX_PAGE), 'utf8');
  return [
    ...differences('app', await appCallsNow(page), APP_CALLS),
    ...differences('page', pageCallsNow(page), PAGE_CALLS),
    ...differences('rules', await ruleCallsNow(), RULE_CALLS),
    ...refusedSpritesFault(root),
  ];
};

export { checkEntries };
