/* @layer renderer-components @kind types */
import type { CheckId, CheckRecord, ItemId } from '@rotp/game-data';
import type { WriteRefusal } from '@rotp/navigation';
import type { CheckRefusals, FieldEditProps } from '../../behavior/studio-tab.type';

type StoryGroup = 'all' | 'story' | 'dungeon' | 'area' | 'held' | 'fairy' | 'other';

interface StoryRowModel {
  check: CheckRecord;
  name: string;
  group: Exclude<StoryGroup, 'all'>;
  done: boolean;
  refusal: WriteRefusal | null;
  needs: string;
  met: boolean;
  missing: readonly CheckRecord[];
}

interface StoryState {
  completed: ReadonlySet<CheckId>;
  inventory: ReadonlySet<ItemId>;
  refusals: CheckRefusals;
}

interface StoryRowProps extends FieldEditProps {
  row: StoryRowModel;
  upTo: readonly CheckRecord[] | null;
}

interface StoryToolbarProps {
  search: string;
  onSearch: (search: string) => void;
  group: StoryGroup;
  onGroup: (group: StoryGroup) => void;
}

export type { StoryGroup, StoryRowModel, StoryRowProps, StoryState, StoryToolbarProps };
