/* @layer renderer-stores @kind types */
import type { StudioPack } from './studio-pack.type';

type StudioDraft = { pack: StudioPack; saved: boolean };

type StudioDrafts = Readonly<Record<string, StudioDraft>>;

interface SpriteStudioState {
  loaded: readonly StudioPack[];
  drafts: StudioDrafts;
  edited: ReadonlySet<string>;
  order: readonly string[];
  draw: (pack: StudioPack) => void;
  markSaved: (draft: StudioDraft) => void;
  settle: (loaded: readonly StudioPack[], written: StudioDrafts) => void;
  setEdited: (packId: string, edited: boolean) => void;
  setOrder: (order: readonly string[]) => void;
  forget: (packId: string) => void;
}

export type { SpriteStudioState, StudioDraft, StudioDrafts };
