/* @layer renderer-components @kind types */
import type { ChangeRequest } from '@rotp/game-core';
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
  missing: readonly CheckRecord[];
}

interface StoryEditProps {
  block: Uint8Array;
  readOnly: boolean;
  change: (change: ChangeRequest) => void;
}

interface StoryRowProps extends StoryEditProps {
  row: StoryRowModel;
  upTo: readonly CheckRecord[] | null;
}

interface StoryToolbarProps {
  search: string;
  onSearch: (search: string) => void;
  group: StoryGroup;
  onGroup: (group: StoryGroup) => void;
}

export type { StoryEditProps, StoryGroup, StoryRowModel, StoryRowProps, StoryToolbarProps };
