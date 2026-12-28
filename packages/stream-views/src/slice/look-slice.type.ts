/* @layer shared-types @kind types */
import type { ButtonMapping, PlayerSheet, TitleProgress } from '@rotp/game-data';
import type { HudLayout } from '@rotp/hud';

type StoreSnapshots = Readonly<Record<string, Readonly<Record<string, unknown>>>>;

interface PackedLetters {
  key: string;
  tiles: string;
  widths: string;
  palette: readonly number[];
}

interface StreamLetters {
  font: PackedLetters | null;
  alphabet: readonly string[];
  lang: string | null;
}

type PackedPlayerSheet = Omit<PlayerSheet, 'pixels'> & { pixels: string };

interface LookFiles {
  hero: PackedPlayerSheet | null;
  progress: TitleProgress;
  pauseNames: object | null;
  glyphPacks: readonly object[];
  glyphPictures: Readonly<Record<string, string>>;
  layouts: Readonly<Record<string, HudLayout>>;
}

interface LookSlice {
  stores: StoreSnapshots;
  language: string;
  names: Readonly<Record<string, string>>;
  letters: StreamLetters;
  buttons: ButtonMapping[];
  files: LookFiles;
  savePictures: readonly (string | null)[];
}

export type { LookFiles, LookSlice, PackedLetters, PackedPlayerSheet, StoreSnapshots, StreamLetters };
