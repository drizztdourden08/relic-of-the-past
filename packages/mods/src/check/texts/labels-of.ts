/* @layer packages @kind logic */
import type { ModManifest } from '../../manifest/mod-manifest.type';
import type { Label } from './labels-of.type';

const named = (field: string, all: Readonly<Record<string, string | undefined>>): Label[] =>
  Object.entries(all).flatMap(([name, text]) => (text === undefined ? [] : [{ field: `${field}.${name}`, text }]));

const labelsOf = ({ adds }: ModManifest): Label[] => [
  ...adds.settings.flatMap(({ label, description, control }, at) => [
    ...named(`adds.settings.${at}`, { label, description }),
    ...(control.kind === 'choice' ? control.options.flatMap((option, one) => named(`adds.settings.${at}.control.options.${one}`, { label: option.label })) : []),
  ]),
  ...adds.pages.flatMap(({ title }, at) => named(`adds.pages.${at}`, { title })),
  ...adds.actions.flatMap(({ label, description }, at) => named(`adds.actions.${at}`, { label, description })),
];

export { labelsOf };
