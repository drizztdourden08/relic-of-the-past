/* @layer renderer-widgets @kind types */
import type { ReactNode, RefObject } from 'react';
import type { PadOverlayState } from '@drizztdourden08/brock-input/renderer';
import type { ButtonIcon, InputBinding, ModernBindings, SnesButton } from '@rotp/game-data';
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { DisplayMapping, DisplayPad, InputDisplay, PadReading } from '@app/input-display';
import type { PadExtraKey } from '@app/compounds/PadDrawing';
import type { PadPart } from '@app/input/pad-art';

interface LiveControl {
  id: string;
  action: string;
  label: string;
  binding: InputBinding;
  icon: ButtonIcon | null;
  device: string;
}

interface ControlSectionData {
  id: string;
  title: string | null;
  controls: LiveControl[];
}

interface ClassicSectionArgs {
  mapping: DisplayMapping;
  nameOf: (button: SnesButton) => string;
}

interface SlotSectionArgs {
  mapping: DisplayMapping;
  bindings: ModernBindings;
  t: I18n['t'];
}

type PressSource = Pick<InputDisplay, 'keys' | 'readings' | 'mapping'>;

interface ControlSectionProps {
  section: ControlSectionData;
  pressed: ReadonlySet<string>;
}

interface ControlTileProps {
  control: LiveControl;
  pressed: boolean;
}

type ControlsView = 'mapping' | 'controller' | 'compact';

type CompactShown = 'pressed' | 'all';

type CompactLine = 'row' | 'column' | 'grid';

type KeyboardShown = 'used' | 'full';

interface ControlsPrefs {
  view: ControlsView;
  device: string;
  names: boolean;
  keyboard: KeyboardShown;
  shown: CompactShown;
  line: CompactLine;
}

type PrefSetter = <K extends keyof ControlsPrefs>(key: K, value: ControlsPrefs[K]) => void;

interface LiveViewProps { display: InputDisplay; prefs: ControlsPrefs }

interface PadSource { pad: DisplayPad; reading: PadReading | undefined }

interface PadView {
  pad: DisplayPad;
  parts: PadPart[];
  state: PadOverlayState;
  extras: PadExtraKey[];
}

type FigureSize = { width: number; height: number };

interface InkBounds { x: number; y: number; width: number; height: number }

interface InkFit { drawnRef: RefObject<HTMLElement | null>; ink: InkBounds | null }

interface NamedPadProps extends FigureSize, Pick<PadView, 'pad' | 'parts' | 'state'> {}

interface PadFigureProps extends PadSource { names: boolean }

interface CompactPadProps extends PadSource { shown: CompactShown }

interface CompactTileProps { name: string; held: boolean; shown: CompactShown; wide?: boolean; children: ReactNode }

interface CompactKeysProps { used: readonly string[]; pressed: readonly string[]; shown: CompactShown }

interface ViewRowsProps { prefs: ControlsPrefs; setPref: PrefSetter }

export type {
  ClassicSectionArgs, CompactKeysProps, CompactLine, CompactPadProps, CompactShown, CompactTileProps, ControlSectionData, ControlSectionProps,
  ControlsPrefs, ControlsView, ControlTileProps, FigureSize, InkBounds, InkFit, KeyboardShown, NamedPadProps, LiveControl, LiveViewProps, PadFigureProps, PadView,
  PrefSetter, PressSource, SlotSectionArgs, ViewRowsProps,
};
