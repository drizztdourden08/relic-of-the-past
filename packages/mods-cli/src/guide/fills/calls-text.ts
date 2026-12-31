/* @layer packages @kind logic */
import { tableText } from '../table-text';
import { CALLS } from './calls-text.constants';

const callsText = (name: string): string => {
  const [front, entries] = CALLS.get(name) ?? ['', {}];
  const rows = Object.entries(entries).map(([path, { signature, about }]) => {
    const own = path.split('.').pop() ?? path;
    return [`\`${front}${path}${signature.replace(/^readonly /, '').slice(own.length).replace(/;$/, '')}\``, about];
  });
  return tableText(['Call', 'Meaning'], rows);
};

export { callsText };
