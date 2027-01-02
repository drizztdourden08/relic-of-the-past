/* @layer renderer-app @kind logic */
import { createElement } from 'react';
import type { ReactNode } from 'react';
import { isPicturePartOn, PICTURE_PRESET_KEY } from '@rotp/features';
import { ENVIRONMENT_SPRITES } from '@app/game/environment-sprites/environment-sprites.constants';
import { EnvironmentSpriteRow } from './EnvironmentSpriteRow';
import { KeyedControlRow } from '../KeyedControlRow';
import type { ControlContext } from '../settings-controls.type';
import { partOfKey } from './part-of-key';
import { PresetRow } from './PresetRow';

const renderImprovementsControl = (key: string, ctx: ControlContext): ReactNode | null => {
  const sprite = ENVIRONMENT_SPRITES.find(({ id }) => key === `environmentSpriteToggles.${id}`);
  if (sprite) return createElement(EnvironmentSpriteRow, { ...ctx, sprite });
  if (key === PICTURE_PRESET_KEY) return createElement(PresetRow, ctx);
  const part = partOfKey(key), { settings, onChange, disabled } = ctx;
  if (part === null) return null;
  const handleChange = (isOn: boolean): void => onChange({ pictureParts: { ...settings.pictureParts, [part]: isOn } });
  return createElement(KeyedControlRow, { settingKey: key, input: { kind: 'toggle', value: isPicturePartOn(settings, part), onChange: handleChange }, disabled });
};

export { renderImprovementsControl };
