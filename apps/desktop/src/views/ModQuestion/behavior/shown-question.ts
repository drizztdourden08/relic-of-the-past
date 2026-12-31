/* @layer renderer-components @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { clashesOf, missingNeeds, olderThan } from '@rotp/mods';
import type { FoundMod } from '@rotp/mods';
import { addsParts } from '@app/mods/text/adds-parts';
import { clashText } from '@app/mods/text/clash-text';
import type { QuestionFacts, QuestionTitle, ShownQuestion } from '../ModQuestion.type';

const manifestsIn = ({ state }: QuestionFacts): FoundMod['manifest'][] => state.found.flatMap((one) => (one.ok ? [one.mod.manifest] : []));

const titleOf = (facts: QuestionFacts): QuestionTitle => {
  const { question: { mod: { id, manifest: { name, author, version } }, opened } } = facts;
  const have = manifestsIn(facts).find((one) => one.id === id)?.version;
  const byline = msg('mods:by', { author, version });
  if (opened === null) return { title: msg('mods:ask.on', { name }), byline, confirm: msg('mods:ask.on.yes') };
  if (have === undefined || have === version) return { title: msg('mods:ask.install', { name }), byline, confirm: msg('mods:ask.install.yes') };
  const word = olderThan(version, have) ? 'back' : 'update';
  return { title: msg(`mods:ask.${word}`, { name }), byline: msg('mods:by.change', { author, have, version }), confirm: msg(`mods:ask.${word}.yes`) };
};

const factsOf = ({ question: { mod: { manifest } }, about, text, spritesShown }: QuestionFacts): Text[] => {
  const { level, rules } = manifest;
  const parts = addsParts(manifest);
  const isNew = rules !== undefined && about !== undefined && about.granted.length > 0 && !about.granted.some((key) => key.startsWith('game.rules'));
  return [
    ...(rules === undefined ? [] : [msg(isNew ? 'mods:touch.rules.new' : 'mods:touch.rules')]),
    ...(parts.length === 0 ? [] : [msg('mods:adds', { parts: parts.map(text) })]),
    ...(manifest.adds.content.some(({ kind }) => kind === 'sprites') && !spritesShown ? [msg('mods:touch.sprite-packs')] : []),
    msg(`mods:level.${level}.note`),
  ];
};

const needWarnings = (facts: QuestionFacts): Text[] => {
  const manifests = manifestsIn(facts);
  return missingNeeds(facts.question.mod.manifest, manifests).map(({ id, version }) =>
    msg('mods:needs.missing', { name: manifests.find((one) => one.id === id)?.name ?? id, version }));
};

const clashWarnings = (facts: QuestionFacts): string[] => {
  const { question: { mod: { id }, claims }, state: { contents }, on, text } = facts;
  const order = on.includes(id) ? on : [...on, id];
  const nameOf = (one: string): string => manifestsIn(facts).find((manifest) => manifest.id === one)?.name ?? one;
  return clashesOf(order.map((one) => ({ id: one, claims: one === id ? claims : contents[one]?.claims ?? [] })))
    .filter(({ winner, loser }) => winner === id || loser === id)
    .map((clash) => clashText(clash, { other: nameOf(clash.winner === id ? clash.loser : clash.winner), wins: clash.winner === id, text }));
};

const shownQuestion = (facts: QuestionFacts): ShownQuestion => {
  const { question: { mod: { manifest: { level } }, opened }, text } = facts;
  const { title, byline, confirm } = titleOf(facts);
  return {
    title: text(title),
    confirm: text(confirm),
    byline: text(byline),
    level: text(msg(`mods:level.${level}`)),
    source: text(msg(opened === null ? 'mods:ask.from-folder' : 'mods:ask.from-file')),
    facts: factsOf(facts).map(text),
    warnings: [...needWarnings(facts).map(text), ...clashWarnings(facts)],
  };
};

export { shownQuestion };
