/* @layer renderer-components @kind types */
import type { LanguageSet } from '@rotp/languages';
import type { EntryFactsProps } from '@rotp/design/packs';
import type { TabItem } from '@drizztdourden08/tessera/primitives';
import type { SaveStatusBadgeProps } from '../SaveStatusBadge.type';
import type { EntryFilter } from '../DialogueTab.type';
import type { NameIssue } from '../../behavior/names';
import type { NamesView } from '../names/names-pane.type';

type StudioStatusProps = SaveStatusBadgeProps & {
  exportStatus: string | null;
  check: NamesView['check'];
  nameIssues: NameIssue[];
  unkept: boolean;
};

type BakeStatus = { tone: 'danger' | 'warning' | 'success'; text: string };

type SetPropertiesProps = {
  set: LanguageSet;
  warnings: number;
};

type EntryPropertiesProps = {
  selection: EntryFactsProps;
  readOnly: boolean;
  onNote: (id: number, note: string) => void;
};

type LanguagePropertiesProps = SetPropertiesProps & {
  selection: EntryFactsProps | null;
  readOnly: boolean;
  onNote: (id: number, note: string) => void;
};

type SectionToolGroupsProps = {
  tabs: TabItem[];
  tab: string;
  query: string;
  filter: EntryFilter;
  onTabChange: (tab: string) => void;
  onQueryChange: (query: string) => void;
  onFilterChange: (filter: EntryFilter) => void;
};

export type {
  BakeStatus, EntryPropertiesProps, LanguagePropertiesProps, SectionToolGroupsProps, SetPropertiesProps, StudioStatusProps,
};
