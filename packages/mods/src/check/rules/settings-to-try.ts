/* @layer packages @kind logic */
import type { RuleSettings } from '@rotp/mod-rules';
import type { ModManifest, ModSetting, ModValue } from '../../manifest/mod-manifest.type';
import { MOST_VARIANTS } from './trial.constants';

const valuesOf = ({ control }: ModSetting): ModValue[] => {
  if (control.kind === 'switch') return [true, false];
  return control.kind === 'range' ? [control.min, control.max] : control.options.map(({ value }) => value);
};

const settingsToTry = ({ adds }: ModManifest): RuleSettings[] => {
  const initial = Object.fromEntries(adds.settings.map(({ key, initial: value }) => [key, value]));
  const others = adds.settings.flatMap((setting) => valuesOf(setting).filter((value) => value !== setting.initial).map((value) => ({ ...initial, [setting.key]: value })));
  return [initial, ...others.slice(0, MOST_VARIANTS)];
};

export { settingsToTry };
