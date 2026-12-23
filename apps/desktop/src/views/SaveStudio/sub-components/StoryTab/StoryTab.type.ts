/* @layer renderer-components @kind types */
import type { NewChange } from '@rotp/game-core';
import type { CheckRecord } from '@rotp/game-data';
import type { WriteRefusal } from '@rotp/navigation';

type StoryGroup = 'all' | 'story' | 'dungeon' | 'area' | 'held' | 'fairy' | 'other';

interface StoryRowModel {
  check: CheckRecord;
  name: string;
  group: Exclude<StoryGroup, 'all'>;
  done: boolean;
  refusal: WriteRefusal | null;
  needs: string;
  met: boolean;
  /** The checks and events it waits on that the file does not hold yet, the deepest first. */
  missing: readonly CheckRecord[];
}

interface StoryEditProps {
  block: Uint8Array;
  readOnly: boolean;
  change: (change: NewChange) => void;
}

interface StoryRowProps extends StoryEditProps {
  row: StoryRowModel;
  /** The events of the row's group up to it, in record order; null for a group with no order. */
  upTo: readonly CheckRecord[] | null;
}

interface StoryToolbarProps {
  search: string;
  onSearch: (search: string) => void;
  group: StoryGroup;
  onGroup: (group: StoryGroup) => void;
}

export type { StoryEditProps, StoryGroup, StoryRowModel, StoryRowProps, StoryToolbarProps };
