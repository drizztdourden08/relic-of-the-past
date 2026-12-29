/* @layer renderer-components @kind constants */
import { ActionControl } from './sub-components/ActionControl';
import { AppPageControl } from './sub-components/AppPageControl';
import { ArtControl } from './sub-components/ArtControl';
import { ChoiceControl } from './sub-components/ChoiceControl';
import { EntriesControl } from './sub-components/EntriesControl';
import { ExprControl } from './sub-components/ExprControl';
import { FlagControl } from './sub-components/FlagControl';
import { GroupControl } from './sub-components/GroupControl';
import { IntegerControl } from './sub-components/IntegerControl';
import { ListsControl } from './sub-components/ListsControl';
import { MotionControl } from './sub-components/MotionControl';
import { NamesControl } from './sub-components/NamesControl';
import { NumbersControl } from './sub-components/NumbersControl';
import { PaintControl } from './sub-components/PaintControl';
import { PictureControl } from './sub-components/PictureControl';
import { PlayHudControl } from './sub-components/PlayHudControl';
import { RefControl } from './sub-components/RefControl';
import { StepControl } from './sub-components/StepControl';
import { StyleControl } from './sub-components/StyleControl';
import { TextControl } from './sub-components/TextControl';
import { ValueControl } from './sub-components/ValueControl';
import { WordsControl } from './sub-components/WordsControl';
import type { HudFieldType } from '@rotp/hud';
import type { FieldControl } from './SchemaFields.type';

const FIELD_CONTROLS: Partial<Record<HudFieldType, FieldControl>> = {
  action: ActionControl,
  'app-page': AppPageControl,
  art: ArtControl,
  choice: ChoiceControl,
  expr: ExprControl,
  flag: FlagControl,
  integer: IntegerControl,
  'list-ref': ChoiceControl,
  lists: ListsControl,
  motion: MotionControl,
  'menu-choice': RefControl,
  names: NamesControl,
  numbers: NumbersControl,
  node: RefControl,
  object: GroupControl,
  objects: EntriesControl,
  page: RefControl,
  panel: RefControl,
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
