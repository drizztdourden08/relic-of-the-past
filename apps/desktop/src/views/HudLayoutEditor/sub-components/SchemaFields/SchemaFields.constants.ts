/* @layer renderer-components @kind constants */
import { ActionControl } from './controls/ActionControl';
import { AppPageControl } from './controls/AppPageControl';
import { ChoiceControl } from './controls/ChoiceControl';
import { EntriesControl } from './controls/EntriesControl';
import { ExprControl } from './controls/ExprControl';
import { FlagControl } from './controls/FlagControl';
import { GroupControl } from './controls/GroupControl';
import { IntegerControl } from './controls/IntegerControl';
import { ListsControl } from './controls/ListsControl';
import { MotionControl } from './controls/MotionControl';
import { NamesControl } from './controls/NamesControl';
import { PaintControl } from './controls/PaintControl';
import { PictureControl } from './controls/PictureControl';
import { PlayHudControl } from './controls/PlayHudControl';
import { RefControl } from './controls/RefControl';
import { StepControl } from './controls/StepControl';
import { StyleControl } from './controls/StyleControl';
import { TextControl } from './controls/TextControl';
import { ValueControl } from './controls/ValueControl';
import { WordsControl } from './controls/WordsControl';
import type { HudFieldType } from '@rotp/hud';
import type { FieldControl } from './SchemaFields.type';

const FIELD_CONTROLS: Partial<Record<HudFieldType, FieldControl>> = {
  action: ActionControl,
  'app-page': AppPageControl,
  choice: ChoiceControl,
  expr: ExprControl,
  flag: FlagControl,
  integer: IntegerControl,
  'list-ref': ChoiceControl,
  lists: ListsControl,
  motion: MotionControl,
  names: NamesControl,
  node: RefControl,
  object: GroupControl,
  objects: EntriesControl,
  page: RefControl,
  paint: PaintControl,
  picture: PictureControl,
  'play-hud': PlayHudControl,
  step: StepControl,
  style: StyleControl,
  text: TextControl,
  value: ValueControl,
  words: WordsControl,
};

export { FIELD_CONTROLS };
