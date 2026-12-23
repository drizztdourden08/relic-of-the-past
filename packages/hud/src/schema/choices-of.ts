/* @layer shared-hud @kind logic */
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { HudFieldChoice } from './schema.type';

const choicesOf = <T extends string>(labels: Readonly<Record<T, Message>>): readonly HudFieldChoice<T>[] =>
  (Object.keys(labels) as T[]).map((value) => ({ value, label: labels[value] }));

export { choicesOf };
