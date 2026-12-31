/* @layer packages @kind logic */
import { RULE_HOOKS } from '@rotp/mod-rules';
import { z } from 'zod';
import {
  MOD_API_VERSION, MOD_FILE_RE, MOD_FORMAT, MOD_FORMAT_VERSION, MOD_ID_RE, MOD_KEY_RE, MOD_LANGUAGE_RE, MOD_LEVELS, MOD_LIST_LIMITS,
  MOD_PLACES, MOD_TEXT_LIMITS, MOD_VERSION_RE,
} from './mod-manifest.constants';

const short = z.string().trim().min(1).max(MOD_TEXT_LIMITS.short);
const long = z.string().trim().max(MOD_TEXT_LIMITS.long);
const key = z.string().regex(MOD_KEY_RE);
const file = z.string().regex(MOD_FILE_RE);

const control = z.discriminatedUnion('kind', [
  z.strictObject({ kind: z.literal('switch') }),
  z.strictObject({ kind: z.literal('range'), min: z.number(), max: z.number(), step: z.number().positive().optional() }),
  z.strictObject({ kind: z.literal('choice'), options: z.array(z.strictObject({ value: key, label: short })).min(2).max(MOD_LIST_LIMITS.options) }),
]);

const setting = z.strictObject({
  key,
  label: short,
  description: short.optional(),
  control,
  initial: z.union([z.boolean(), z.number(), z.string()]),
  page: short,
});

const page = z.strictObject({ id: key, title: short, as: z.enum(MOD_PLACES), script: file });

const access = z.discriminatedUnion('kind', [
  z.strictObject({ kind: z.literal('game.rules'), hooks: z.array(z.enum(RULE_HOOKS)).min(1) }),
]);

const modManifestSchema = z.strictObject({
  format: z.literal(MOD_FORMAT),
  formatVersion: z.literal(MOD_FORMAT_VERSION),
  id: z.string().regex(MOD_ID_RE),
  name: short,
  author: short,
  version: z.string().regex(MOD_VERSION_RE),
  license: short,
  description: long,
  level: z.enum(MOD_LEVELS),
  api: z.literal(MOD_API_VERSION),
  adds: z.strictObject({
    settings: z.array(setting).max(MOD_LIST_LIMITS.settings).default([]),
    pages: z.array(page).max(MOD_LIST_LIMITS.pages).default([]),
  }),
  app: file.optional(),
  rules: file.optional(),
  access: z.array(access).max(MOD_LIST_LIMITS.access).default([]),
  texts: z.array(z.string().regex(MOD_LANGUAGE_RE)).default([]),
  rooms: z.array(key).max(MOD_LIST_LIMITS.rooms).default([]),
  lines: z.array(z.string().regex(MOD_LANGUAGE_RE)).default([]),
});

export { modManifestSchema };
