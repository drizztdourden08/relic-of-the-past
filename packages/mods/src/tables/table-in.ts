/* @layer packages @kind logic */
import type { z } from 'zod';
import { jsonOf } from '../manifest/json-of';
import { ModReadError } from '../read/mod-read-error';

const tableIn = <T extends z.ZodTypeAny>(schema: T, file: string, text: string): z.infer<T> => {
  const json = jsonOf(text);
  if ('detail' in json) throw new ModReadError({ kind: 'not-json', detail: `${file}: ${json.detail}` });
  const read = schema.safeParse(json.value);
  if (read.success) return read.data as z.infer<T>;
  const [issue] = read.error.issues;
  throw new ModReadError({ kind: 'bad-table', file, detail: [...(issue?.path ?? []), issue?.message ?? ''].join(' ') });
};

export { tableIn };
