/* @layer packages @kind logic */
import type { CallEntries } from './calls/call-entry.type';
import { STEP } from './interface-text.constants';

const plain = (text: string): string => text.replaceAll('*/', '* /');

const memberText = ({ signature, about }: { signature: string; about: string }, deep: string): string =>
  `${deep}/** ${plain(about)} */\n${deep}${signature}`;

const interfaceText = (name: string, about: string, entries: CallEntries): string => {
  const groups = new Map<string, string[]>();
  for (const [path, entry] of Object.entries(entries)) {
    const [group = '', member] = path.split('.');
    const text = member === undefined ? memberText(entry, STEP) : memberText(entry, STEP + STEP);
    groups.set(group, [...(groups.get(group) ?? []), text]);
  }
  const isGroup = (group: string): boolean => entries[group] === undefined;
  const body = [...groups].map(([group, members]) => (isGroup(group) ? `${STEP}readonly ${group}: {\n${members.join('\n')}\n${STEP}};` : members.join('\n')));
  return `/** ${about} */\ninterface ${name} {\n${body.join('\n')}\n}\n`;
};

export { interfaceText };
