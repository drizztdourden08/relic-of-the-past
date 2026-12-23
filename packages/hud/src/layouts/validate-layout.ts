/* @layer shared-hud @kind logic */
import { checkKeys, isRecord, nonEmptyText } from './validate-box';
import { validateCredit } from './validate-credit';
import { validateNotices } from './validate-notices';
import { validateRoot } from './validate-root';
import { validateStreamer } from './validate-streamer';
import { collectReflowWarnings } from './validate-motion-warnings';
import { worstCaseNodeCount } from './validate-expand-budget';
import { MAX_EXPANDED_NODES } from '../data/expand-limits.constants';
import { LAYOUT_KEYS, REVEALS, SCREEN_LOCKED } from './validate-layout.constants';
import type { HudClusterReveal, HudLayout } from '../types/hud-layout';
import type { Issues } from './validate-box';
import type { LayoutHeader, LayoutRoots, ValidationResult } from './validate-layout.type';

const checkOptionalText = (field: unknown, path: string, message: string, errors: Issues): void => {
  if (field !== undefined && typeof field !== 'string') errors.push(`${path}: ${message}`);
};

const checkHeader = (value: Record<string, unknown>, errors: Issues): LayoutHeader => {
  checkKeys(value, LAYOUT_KEYS, 'layout', errors);
  const id = nonEmptyText(value.id);
  if (!id) errors.push('layout.id: a layout needs a non-empty id');
  const name = nonEmptyText(value.name);
  if (!name) errors.push('layout.name: a layout needs a non-empty name');
  if (typeof value.builtIn !== 'boolean') errors.push('layout.builtIn: expected true or false');
  checkOptionalText(value.basedOn, 'layout.basedOn', 'expected the id of the layout this one started from', errors);
  checkOptionalText(value.glyphPack, 'layout.glyphPack', "expected a pack id, or 'auto' to follow the device", errors);
  const reveal = REVEALS.find((candidate) => candidate === value.inGameplay);
  if (value.inGameplay !== undefined && !reveal) {
    errors.push(`layout.inGameplay: expected one of ${REVEALS.join(', ')}, got ${JSON.stringify(value.inGameplay)}`);
  }
  return { id, name, reveal };
};

const optionalFields = (value: Record<string, unknown>, reveal: HudClusterReveal | undefined): Partial<HudLayout> => ({
  ...(typeof value.basedOn === 'string' ? { basedOn: value.basedOn } : {}),
  ...(typeof value.glyphPack === 'string' ? { glyphPack: value.glyphPack } : {}),
  ...(reveal ? { inGameplay: reveal } : {}),
});

const rootsAt = (value: Record<string, unknown>, issues: Issues): LayoutRoots => {
  const seen = new Set<string>();
  const screen = value.screen === undefined
    ? null
    : validateRoot(value.screen, { path: 'layout.screen', locked: SCREEN_LOCKED, box: 'screen', issues, seen });
  const notices = value.notices === undefined ? null : validateNotices(value.notices, issues, seen);
  const streamer = value.streamer === undefined ? null : validateStreamer(value.streamer, issues, seen);
  if (value.screen === undefined) issues.push('layout.screen: a layout with no screen draws nothing');
  return { screen, ...(notices ? { notices } : {}), ...(streamer ? { streamer } : {}) };
};

const worstCaseOf = ({ screen, notices, streamer }: LayoutRoots): number =>
  [screen, notices?.node, streamer].reduce((sum, root) => sum + (root ? worstCaseNodeCount(root) : 0), 0);

const validateLayout = (value: unknown): ValidationResult => {
  const errors: Issues = [];
  if (!isRecord(value)) return { doc: null, errors: ['expected a layout document object'], warnings: [] };
  const { id, name, reveal } = checkHeader(value, errors);
  const credit = value.credit === undefined ? null : validateCredit(value.credit, errors);
  const { screen, ...others } = rootsAt(value, errors);
  if (!screen || errors.length) return { doc: null, errors, warnings: [] };

  const worstCase = worstCaseOf({ screen, ...others });
  if (worstCase > MAX_EXPANDED_NODES) {
    errors.push(
      `layout.screen: worst-case expansion is ${worstCase} nodes, over the ${MAX_EXPANDED_NODES} limit - `
      + `a repeat's count or a switch's cases are drawing too much`,
    );
    return { doc: null, errors, warnings: [] };
  }

  return {
    doc: { id, name, builtIn: value.builtIn === true, ...optionalFields(value, reveal), ...(credit ? { credit } : {}), screen, ...others },
    errors,
    warnings: collectReflowWarnings(screen),
  };
};

export { validateLayout };
