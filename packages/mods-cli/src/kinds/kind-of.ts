/* @layer packages @kind logic */
import type { Kind } from './kind.type';
import { KIND_ORDER, KIND_TEXTS } from './kinds.constants';

const FILE_RE = /^```[a-z]+ (\S+)\n([\s\S]*?)^```$/gm;
const HEAD_RE = /^<!--.*-->\n# .*\n+/;

const kindOf = (name: string): Kind | null => {
  const whole = KIND_ORDER.some((one) => one === name) ? KIND_TEXTS[`./files/${name}.md`] : undefined;
  if (whole === undefined) return null;
  const text = whole.replace(HEAD_RE, '').trim();
  const files = new Map([...text.matchAll(FILE_RE)].map(([, file = '', content = '']): [string, string] => [file, content]));
  return { name, about: text.split('\n', 1)[0] ?? '', text, files };
};

export { kindOf };
