/* @layer renderer-app @kind logic */
import { createElement } from 'react';
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { ReactNode } from 'react';
import { DIALOG_SPEED_STOPS } from '@rotp/game-data';
import type { DialogSpeedStop } from '@rotp/game-data';
import { TURBO_SPEEDS, WALK_SPEEDS, formatTurboSpeed, turboSpeedAt, turboSpeedIndex } from '@rotp/game-core';
import { IndexSliderRow, stopSliderRow } from '../IndexSliderRow';
import { KeyedControlRow } from '../KeyedControlRow';
import { PathLookControl } from '../PathLookControl';
import { FlyingTileDesignRow } from './FlyingTileDesignRow';
import { FlyingTileSetRow } from './FlyingTileSetRow';
import { FlyingTilesModeRow } from './FlyingTilesModeRow';
import { DialogHoldRow } from './DialogHoldRow';
import { formatDialogSpeed } from './format-dialog-speed';
import { formatWalkSpeed } from './format-walk-speed';
import type { ControlContext } from '../settings-controls.type';

const formatTurboIndex = (index: number): string => formatTurboSpeed(turboSpeedAt(index));

const formatSeconds = (value: number): string => `${value}s`;

const renderGameplayControl = (key: string, ctx: ControlContext): ReactNode | null => {
  const { settings, onChange, disabled } = ctx;
  switch (key) {
    case 'pathLook':
      return createElement(PathLookControl, { settings, onChange, disabled });
    case 'turboSpeed':
      return createElement(IndexSliderRow, {
        settingKey: key,
        index: turboSpeedIndex(settings.turboSpeed),
        count: TURBO_SPEEDS.length,
        formatIndex: formatTurboIndex,
        onIndex: (index: number) => onChange({ turboSpeed: turboSpeedAt(index) }),
        disabled,
      });
    case 'dialogSpeed':
      return stopSliderRow({
        settingKey: key,
        stops: DIALOG_SPEED_STOPS,
        value: settings.dialogSpeed,
        format: formatDialogSpeed,
        onStop: (stop) => onChange({ dialogSpeed: stop as DialogSpeedStop }),
        disabled,
      });
    case 'walkSpeed':
      return stopSliderRow({
        settingKey: key,
        stops: WALK_SPEEDS,
        value: settings.walkSpeed,
        format: formatWalkSpeed,
        onStop: (walkSpeed) => onChange({ walkSpeed }),
        disabled,
      });
    case 'flyingTilesMode':
      return createElement(FlyingTilesModeRow, ctx);
    case 'flyingTileDesign':
      return createElement(FlyingTileDesignRow, ctx);
    case 'flyingTileSet':
      return createElement(FlyingTileSetRow, ctx);
    case 'dialogHoldToAccelerate':
      return createElement(DialogHoldRow, {
        label: msg('settings-gameplay:dialog-hold-to-accelerate.label'),
        description: msg('settings-gameplay:dialog-hold-to-accelerate.description'),
        enabled: settings.dialogHoldToAccelerate,
        speed: settings.dialogHoldSpeed,
        disabled,
        onChange,
      });
    case 'saveHoldDuration':
      return createElement(KeyedControlRow, {
        settingKey: key,
        input: {
          kind: 'slider', value: settings.saveHoldDuration, min: 1, max: 5, step: 0.5, formatValue: formatSeconds,
          onChange: (saveHoldDuration: number) => onChange({ saveHoldDuration }),
        },
        disabled,
      });
    default:
      return null;
  }
};

export { renderGameplayControl };
