/* @layer renderer-components @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { asksMore, missingNeeds, restsInSeed } from '@rotp/mods';
import type { Clash } from '@rotp/mods';
import { clashText } from '@app/mods/text/clash-text';
import type { RowFacts, RowNote } from './mod-list.type';
import { OFFER_NAMES } from './row-notes.constants';
import { stopText } from './stop-text';

const nameIn = ({ state }: RowFacts, id: string): string => {
  const one = state.found.find((read) => read.id === id);
  return one?.ok === true ? one.mod.manifest.name : id;
};

const needNotes = (facts: RowFacts): RowNote[] => {
  const { mod, on, state, text } = facts;
  const all = state.found.flatMap((one) => (one.ok ? [one.mod.manifest] : []));
  const missing = missingNeeds(mod.manifest, all);
  const asleep = mod.manifest.needs.filter(({ id }) => !on.includes(id) && !missing.some((one) => one.id === id));
  return [
    ...missing.map(({ id, version }) => text(msg('mods:needs.missing', { name: nameIn(facts, id), version }))),
    ...asleep.map(({ id }) => text(msg('mods:needs.off', { name: nameIn(facts, id) }))),
  ].map((one): RowNote => ({ tone: 'warning', text: one, asks: true }));
};

const clashNote = (facts: RowFacts, clash: Clash): RowNote => {
  const wins = clash.winner === facts.mod.id;
  const other = wins ? clash.loser : clash.winner;
  return { tone: 'info', text: clashText(clash, { other: nameIn(facts, other), wins, text: facts.text }), swapWith: other, asks: !wins };
};

const seedNotes = ({ mod: { rooms }, isSeed, text }: RowFacts): RowNote[] => (
  isSeed && restsInSeed(rooms) ? [{ tone: 'info', text: text(msg('mods:rooms-rest')) }] : []
);

const rowNotes = (facts: RowFacts): RowNote[] => {
  const { mod: { id, manifest }, on, clashes, state, spritesShown, text } = facts;
  const stop = state.stops[id];
  if (stop !== undefined) return [{ tone: 'danger', text: text(stopText(stop)), asks: true }];
  if (!on.includes(id)) return [];
  const has = (kind: string): boolean => manifest.adds.content.some((one) => one.kind === kind);
  const plain: RowNote[] = [
    ...(asksMore(manifest, state.about[id]) ? [{ tone: 'warning' as const, text: text(msg('mods:asks-more')), asks: true }] : []),
    ...(has('sprites') && !spritesShown ? [{ tone: 'warning' as const, text: text(msg('mods:sprites-off')), showsSprites: true, asks: true }] : []),
  ];
  const later: RowNote[] = has('music') || has('names') ? [{ tone: 'info', text: text(msg('mods:next-start')) }] : [];
  const offers = (state.contents[id]?.packs ?? []).flatMap((pack): RowNote[] => {
    const name = OFFER_NAMES[pack.kind];
    return name === undefined ? [] : [{ tone: 'info', text: text(msg(`mods:offer.${name}`)), offers: pack }];
  });
  return [...needNotes(facts), ...plain, ...seedNotes(facts), ...offers, ...clashes.filter(({ winner, loser }) => winner === id || loser === id).map((clash) => clashNote(facts, clash)), ...later];
};

export { rowNotes };
