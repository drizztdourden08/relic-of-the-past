/* @layer shared-storage @kind logic */
import type { LanguageSet, NameValue } from '../messages';
import { BASE_FORM, layerNames, nameCatalog, rulesFor, valueText } from '../messages/names';
import { entrySightings } from './from-patch/entry-sightings';
import type { NameProposal, NameSighting, PatchNames } from './from-patch/from-patch.type';

type Votes = Map<string, Map<string, number>>;

const voteKey = ({ key, form }: Pick<NameSighting, 'key' | 'form'>): string => `${key}\n${form}`;

const collect = (base: LanguageSet, patched: LanguageSet): { votes: Votes; compared: number; unread: number } => {
  const theirs = new Map(patched.dialogue.map((entry) => [entry.id, entry]));
  const votes: Votes = new Map();
  let compared = 0;
  let unread = 0;
  for (const entry of base.dialogue) {
    const other = theirs.get(entry.id);
    if (!other || !entry.tokens.some((token) => token.t === 'ref')) continue;
    compared += 1;
    const sightings = entrySightings(entry, other);
    if (sightings === null) { unread += 1; continue; }
    for (const sighting of sightings) {
      const texts = votes.get(voteKey(sighting)) ?? new Map<string, number>();
      texts.set(sighting.text, (texts.get(sighting.text) ?? 0) + 1);
      votes.set(voteKey(sighting), texts);
    }
  }
  return { votes, compared, unread };
};

const winnerOf = (texts: Map<string, number> | undefined): { text: string; seen: number; mixed: boolean } | null => {
  const ranked = [...(texts ?? [])].sort((a, b) => b[1] - a[1]);
  const top = ranked[0];
  return top ? { text: top[0], seen: top[1], mixed: ranked.length > 1 } : null;
};

const namesFromPatchedSet = (base: LanguageSet, patched: LanguageSet): PatchNames => {
  const rules = rulesFor(base.base);
  const index = layerNames({ catalog: nameCatalog.all(), set: base, packs: [] });
  const { votes, compared, unread } = collect(base, patched);
  const proposals: NameProposal[] = [];

  for (const [key, entry] of index) {
    const current = entry.layers[0]?.value;
    if (!current) continue;
    const value: NameValue = { base: current.base, ...(current.grammar ? { grammar: { ...current.grammar } } : {}) };
    const forms: Record<string, string> = {};
    let seen = 0;
    let mixed = false;
    for (const form of new Set([BASE_FORM, ...Object.keys(current.forms ?? {}), ...rules.forms.map((spec) => spec.id)])) {
      const winner = winnerOf(votes.get(voteKey({ key, form })));
      if (!winner || winner.text === valueText(current, { form }, rules)) continue;
      if (form !== BASE_FORM && winner.text === valueText(value, { form }, rules)) continue;
      if (form === BASE_FORM) value.base = winner.text;
      else forms[form] = winner.text;
      seen += winner.seen;
      mixed ||= winner.mixed;
    }
    if (seen === 0) continue;
    const kept = value.base === current.base ? { ...current.forms, ...forms } : forms;
    if (Object.keys(kept).length > 0) value.forms = kept;
    proposals.push({ key, label: entry.declaration.label, from: current.base, to: value.base, seen, mixed, value });
  }
  return { proposals, compared, unread };
};

export { namesFromPatchedSet };
