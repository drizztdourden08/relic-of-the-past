/* @layer shared-hud @kind logic */
import { ISSUE } from './issue-texts';
import { checkKeys, isRecord, numberAt } from './validate-box';
import { SDL_AXIS, SDL_BUTTON } from '@rotp/game-data';
import { BUTTON_KEYS, OPTIONAL_STATES, STATES, VERBS } from './validate-button-node.constants';
import type { Issues } from './validate-box';
import type { HudButtonBind, HudButtonFace, HudButtonSpec, HudButtonVerb } from '../types/hud-button';

const isGlyphPosition = (value: string): boolean => value === 'DPAD' || value in SDL_BUTTON || value in SDL_AXIS;

const bindAt = (value: unknown, path: string, issues: Issues): HudButtonBind | null => {
  if (!isRecord(value)) { issues.push({ path, message: ISSUE.needs('button', 'bind') }); return null; }
  if (value.kind === 'verb') {
    checkKeys(value, ['kind', 'verb'], path, issues);
    if (typeof value.verb !== 'string' || !(VERBS as readonly string[]).includes(value.verb)) {
      issues.push({ path: `${path}.verb`, message: ISSUE.oneOfGot(VERBS, value.verb) });
      return null;
    }
    return { kind: 'verb', verb: value.verb as HudButtonVerb };
  }
  if (value.kind === 'slot') {
    checkKeys(value, ['kind', 'index'], path, issues);
    const index = numberAt(value.index, `${path}.index`, issues);
    if (index === undefined || !Number.isInteger(index) || index < 1) {
      issues.push({ path: `${path}.index`, message: ISSUE.slotNumber() });
      return null;
    }
    return { kind: 'slot', index };
  }
  issues.push({ path: `${path}.kind`, message: ISSUE.eitherGot("'verb'", "'slot'", value.kind) });
  return null;
};

const faceAt = (value: unknown, path: string, issues: Issues): HudButtonFace | undefined => {
  if (!isRecord(value)) {
    issues.push({ path, message: ISSUE.either("{ from: 'image', file }", "{ from: 'glyph', pack, glyph }") });
    return undefined;
  }
  if (value.from === 'image') {
    checkKeys(value, ['from', 'file'], path, issues);
    if (typeof value.file !== 'string' || !value.file.trim()) {
      issues.push({ path: `${path}.file`, message: ISSUE.needs('face', 'file') });
      return undefined;
    }
    return { from: 'image', file: value.file };
  }
  if (value.from === 'glyph') {
    checkKeys(value, ['from', 'pack', 'glyph'], path, issues);
    if (typeof value.pack !== 'string' || !value.pack.trim()) {
      issues.push({ path: `${path}.pack`, message: ISSUE.needs('glyph-face', 'pack') });
      return undefined;
    }
    if (typeof value.glyph !== 'string' || !isGlyphPosition(value.glyph)) {
      issues.push({ path: `${path}.glyph`, message: ISSUE.position(value.glyph) });
      return undefined;
    }
    return { from: 'glyph', pack: value.pack, glyph: value.glyph };
  }
  issues.push({ path: `${path}.from`, message: ISSUE.eitherGot("'image'", "'glyph'", value.from) });
  return undefined;
};

const statesAt = (value: unknown, path: string, issues: Issues): HudButtonSpec['states'] | null => {
  if (!isRecord(value)) { issues.push({ path, message: ISSUE.needs('button', 'states') }); return null; }
  checkKeys(value, STATES, path, issues);
  const idle = faceAt(value.idle, `${path}.idle`, issues);
  if (!idle) return null;
  const rest: Partial<HudButtonSpec['states']> = {};
  OPTIONAL_STATES.forEach((state) => {
    if (value[state] === undefined) return;
    const face = faceAt(value[state], `${path}.${state}`, issues);
    if (face) rest[state] = face;
  });
  return { idle, ...rest };
};

const buttonSpec = (value: Record<string, unknown>, path: string, issues: Issues): HudButtonSpec | null => {
  checkKeys(value, BUTTON_KEYS, path, issues);
  const bind = bindAt(value.bind, `${path}.bind`, issues);
  const states = statesAt(value.states, `${path}.states`, issues);
  if (!bind || !states) return null;
  return { type: 'button', bind, states };
};

export { buttonSpec };
