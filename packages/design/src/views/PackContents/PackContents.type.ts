/* @layer renderer-components @kind types */
import type { StoreKind, ZipEntry } from '@rotp/hub-contracts';
import type { LanguageSet } from '@rotp/languages';
import type { MsuPackManifest } from '@rotp/game-data';
import type { SetFontAssets } from '../../packs/language/behavior/language-behavior.type';
import type { ViewerLabels } from '../../packs/character/compounds/SpriteSheetViewer';
import type { HudPackViewerWords } from '../../packs/hud/HudPackViewer';
import type { DialogueBrowserWords } from '../../packs/language/compounds/DialogueBrowser';
import type { NamesPackViewerWords } from '../../packs/names/NamesPackViewer';
import type { TrackListWords } from '../../packs/music/compounds/TrackList';
import type { PackSource } from '../../packs/pack-source.type';

type PackContentsWords = {
  reading: string;
  readProblem: (cause: unknown) => string;
  playProblem: (cause: unknown) => string;
  tracks: TrackListWords;
  character: ViewerLabels;
  language: DialogueBrowserWords;
  names: NamesPackViewerWords;
  hud: HudPackViewerWords;
};

type PackContentsProps = {
  kind: StoreKind;
  source: PackSource;
  words: PackContentsWords;
  className?: string;
};

type LanguagePack = {
  set: LanguageSet;
  font: SetFontAssets | null;
};

type MusicPack = {
  manifest: MsuPackManifest;
  entries: ReadonlyMap<string, ZipEntry>;
};

type PackFailure = { cause: unknown };

type PackRead<T> = {
  data: T | null;
  failure: PackFailure | null;
  loading: boolean;
};

type PackKindProps = {
  source: PackSource;
  words: PackContentsWords;
};

type ContentsStatusProps = {
  failure: PackFailure | null;
  words: Pick<PackContentsWords, 'reading' | 'readProblem'>;
};

export type {
  ContentsStatusProps, LanguagePack, MusicPack, PackContentsProps, PackContentsWords, PackKindProps, PackRead,
};
