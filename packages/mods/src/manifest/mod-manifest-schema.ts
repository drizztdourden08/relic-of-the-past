/* @layer packages @kind logic */
import { RULE_HOOKS } from '@rotp/mod-rules';
import { z } from 'zod';
import { TABLE_NAMES } from '../tables/mod-tables.constants';
import {
  MOD_ACTION_PLACES, MOD_API_VERSION, MOD_COLOUR_RE, MOD_FILE_RE, MOD_FORMAT, MOD_FORMAT_VERSION, MOD_HOST_RE, MOD_HUD_FILE_RE, MOD_HUD_SPOTS, MOD_ICON_RE, MOD_ID_RE, MOD_KEY_RE, MOD_LANGUAGE_RE,
  MOD_LEVELS, MOD_LIST_LIMITS, MOD_PACK_RE, MOD_PICTURE_RE, MOD_PLACES, MOD_TEXT_LIMITS, MOD_VALUE_RE, MOD_VERSION_RE,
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

const action = z.strictObject({
  id: key,
  label: short,
  description: short.optional(),
  icon: z.string().regex(MOD_ICON_RE).optional(),
  opens: key.optional(),
  in: z.array(z.enum(MOD_ACTION_PLACES)).default([]),
});

const content = z.discriminatedUnion('kind', [
  z.strictObject({ kind: z.literal('sprites'), file: z.string().regex(MOD_PACK_RE.sprites) }),
  z.strictObject({ kind: z.literal('music'), file: z.string().regex(MOD_PACK_RE.music) }),
  z.strictObject({ kind: z.literal('names'), file: z.string().regex(MOD_PACK_RE.names) }),
  z.strictObject({ kind: z.literal('hud'), file: z.string().regex(MOD_PACK_RE.hud) }),
  z.strictObject({ kind: z.literal('language'), file: z.string().regex(MOD_PACK_RE.language) }),
  z.strictObject({ kind: z.literal('character'), file: z.string().regex(MOD_PACK_RE.character) }),
]);

const colour = z.string().toLowerCase().regex(MOD_COLOUR_RE).optional();

const colours = z.strictObject({ primary: colour, secondary: colour, tertiary: colour, 'gradient-from': colour, 'gradient-to': colour });

const hudPart = z.strictObject({ id: key, file: z.string().regex(MOD_HUD_FILE_RE), at: z.enum(MOD_HUD_SPOTS) });

const values = z.record(z.string().regex(MOD_VALUE_RE), z.union([z.number(), z.string().max(MOD_TEXT_LIMITS.value)]))
  .refine((all) => Object.keys(all).length <= MOD_LIST_LIMITS.values);

const need = z.strictObject({ id: z.string().regex(MOD_ID_RE), version: z.string().regex(MOD_VERSION_RE) });

const access = z.discriminatedUnion('kind', [
  z.strictObject({ kind: z.literal('game.rules'), hooks: z.array(z.enum(RULE_HOOKS)).min(1) }),
  z.strictObject({ kind: z.literal('net'), hosts: z.array(z.string().regex(MOD_HOST_RE)).min(1).max(MOD_LIST_LIMITS.hosts), why: short }),
  z.strictObject({ kind: z.literal('net.any'), why: short }),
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
  picture: z.string().regex(MOD_PICTURE_RE).optional(),
  changes: z.string().trim().max(MOD_TEXT_LIMITS.changes).optional(),
  level: z.enum(MOD_LEVELS),
  api: z.literal(MOD_API_VERSION),
  adds: z.strictObject({
    settings: z.array(setting).max(MOD_LIST_LIMITS.settings).default([]),
    pages: z.array(page).max(MOD_LIST_LIMITS.pages).default([]),
    actions: z.array(action).max(MOD_LIST_LIMITS.actions).default([]),
    content: z.array(content).max(MOD_LIST_LIMITS.content).default([]),
    colours: colours.default({}),
    hud: z.array(hudPart).max(MOD_LIST_LIMITS.hud).default([]),
    values: values.default({}),
  }),
  app: file.optional(),
  rules: file.optional(),
  access: z.array(access).max(MOD_LIST_LIMITS.access).default([]),
  needs: z.array(need).max(MOD_LIST_LIMITS.needs).default([]),
  texts: z.array(z.string().regex(MOD_LANGUAGE_RE)).default([]),
  rooms: z.array(key).max(MOD_LIST_LIMITS.rooms).default([]),
  items: z.array(key).max(MOD_LIST_LIMITS.items).default([]),
  people: z.array(key).max(MOD_LIST_LIMITS.people).default([]),
  tables: z.array(z.enum(TABLE_NAMES)).default([]),
  lines: z.array(z.string().regex(MOD_LANGUAGE_RE)).default([]),
});

export { modManifestSchema };
