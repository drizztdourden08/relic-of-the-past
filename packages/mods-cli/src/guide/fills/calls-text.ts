/* @layer packages @kind logic */
import { APP_CALLS } from '../../reference/calls/app-calls.constants';
import type { CallEntries } from '../../reference/calls/call-entry.type';
import { PAGE_CALLS } from '../../reference/calls/page-calls.constants';
import { RULE_CALLS } from '../../reference/calls/rule-calls.constants';
import { tableText } from '../table-text';

const CALLS = new Map<string, readonly [front: string, entries: CallEntries]>([['app', ['app.', APP_CALLS]], ['page', ['page.', PAGE_CALLS]], ['rules', ['', RULE_CALLS]]]);

const callsText = (name: string): string => {
  const [front, entries] = CALLS.get(name) ?? ['', {}];
  const rows = Object.entries(entries).map(([path, { signature, about }]) => {
    const own = path.split('.').pop() ?? path;
    return [`\`${front}${path}${signature.replace(/^readonly /, '').slice(own.length).replace(/;$/, '')}\``, about];
  });
  return tableText(['Call', 'Meaning'], rows);
};

export { callsText };
