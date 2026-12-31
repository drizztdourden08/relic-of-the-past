/* @layer packages @kind logic */
import { z } from 'zod';
import { MOD_KEY_RE } from '../manifest/mod-manifest.constants';
import { MOST_LETTERS, MOST_LINES, MOST_PAGES } from './mod-lines.constants';

const page = z.string().trim().min(1);

const line = z.union([page.transform((one) => [one]), z.array(page).min(1).max(MOST_PAGES)])
  .refine((pages) => pages.join('').length <= MOST_LETTERS, { message: `${MOST_LETTERS}` });

const modLinesSchema = z.record(z.string().regex(MOD_KEY_RE), line)
  .refine((lines) => Object.keys(lines).length <= MOST_LINES, { message: `${MOST_LINES}` });

export { modLinesSchema };
