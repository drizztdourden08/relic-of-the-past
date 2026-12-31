/* @layer packages @kind logic */
import type { CheckInput } from '../check-input.type';
import { textIn } from '../json/text-in';
import type { ReadScript, ScriptKind } from './read-scripts.type';
import { withoutComments } from './without-comments';

const readScripts = ({ manifest: { app, adds }, files }: CheckInput): ReadScript[] => {
  const named = new Map<string, ScriptKind>(adds.pages.map(({ script }) => [script, 'page']));
  if (app !== undefined) named.set(app, 'app');
  return [...named].flatMap(([file, kind]) => {
    const text = textIn(files, file);
    return text === null ? [] : [{ file, kind, code: withoutComments(text) }];
  });
};

export { readScripts };
