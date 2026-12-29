/* @layer shared-hud @kind types */
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { HudAction, HudElementSpec, HudInputKind } from '../types';

type HudFieldType =
  | 'value' | 'expr' | 'integer' | 'step' | 'flag' | 'choice' | 'text' | 'words' | 'paint' | 'style' | 'motion'
  | 'node' | 'page' | 'panel' | 'app-page' | 'list-ref' | 'picture' | 'art' | 'names' | 'play-hud' | 'action' | 'object' | 'objects'
  | 'lists' | 'root' | 'custom' | 'numbers' | 'menu-choice';

type HudFieldGroup =
  | 'identity' | 'placement' | 'size' | 'look' | 'motion' | 'content' | 'cursor' | 'buttons' | 'when' | 'tree';

type HudTableName =
  | 'focus' | 'neighbours' | 'press' | 'state' | 'list' | 'sort' | 'menu' | 'page' | 'quick' | 'veil' | 'pose' | 'frame'
  | 'notices' | 'notice-show' | 'notice-place' | 'notice-timing' | 'rupee-rule' | 'panel'
  | 'stretched' | 'texture' | 'shape-pictures' | 'choice';

interface HudFieldChoice<T extends string = string> { value: T; label: Message }

interface HudFieldDef {
  type: HudFieldType;
  group: HudFieldGroup;
  label: Message;
  note?: Message;
  required?: boolean;
  choices?: readonly HudFieldChoice[];
  of?: HudTableName;
  min?: number;
  max?: number;
  default?: string | number | boolean;
}

interface HudField extends HudFieldDef { name: string }

type HudFieldTable<T extends object> = Readonly<Record<keyof T & string, HudFieldDef>>;

type HudElementType = HudElementSpec['type'];

type HudElementFamily = 'art' | 'text' | 'logic' | 'menu';

interface HudElementDef { family: HudElementFamily; label: Message; note?: Message }

type HudElementTable = {
  readonly [K in HudElementType]: HudElementDef & {
    fields: HudFieldTable<Omit<Extract<HudElementSpec, { type: K }>, 'type'>>;
  };
};

interface HudElementKind extends HudElementDef { type: HudElementType; fields: readonly HudField[] }

type HudInputDef = Pick<HudFieldDef, 'type' | 'label' | 'choices'>;

type HudInputTable = Readonly<Record<HudInputKind, HudInputDef>>;

interface HudInputEntry extends HudInputDef { kind: HudInputKind }

type HudActionName = HudAction['do'];

type HudActionTable = {
  readonly [K in HudActionName]: {
    label: Message;
    note?: Message;
    fields: HudFieldTable<Omit<Extract<HudAction, { do: K }>, 'do'>>;
  };
};

interface HudActionEntry { do: HudActionName; label: Message; note?: Message; fields: readonly HudField[] }

export type {
  HudActionEntry, HudActionName, HudActionTable, HudElementFamily, HudElementKind, HudElementTable,
  HudElementType, HudField, HudFieldChoice, HudFieldDef, HudFieldGroup, HudFieldTable, HudFieldType, HudInputEntry,
  HudInputTable, HudTableName,
};
