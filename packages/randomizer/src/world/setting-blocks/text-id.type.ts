/* @layer shared-game @kind types */
import type { MessageKey, ValuesOf } from '@drizztdourden08/brock-core/i18n';

type PlainKey<K extends string> = K extends MessageKey ? (Record<never, never> extends ValuesOf<K> ? K : never) : never;

type IdAfter<Start extends string, K extends string> = K extends `${Start}${infer Id}` ? Id : never;

type TextId<Start extends string> = string extends MessageKey ? string : IdAfter<Start, PlainKey<MessageKey>>;

export type { TextId };
