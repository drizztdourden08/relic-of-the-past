/* @layer renderer-app @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Image } from '@drizztdourden08/tessera/primitives';
import { PreviewSelector } from '@drizztdourden08/tessera/composites';
import type { ENVIRONMENT_SPRITES } from '@app/game/environment-sprites/environment-sprites.constants';
import { publicAsset } from '@app/public-asset/public-asset';
import { KeyedControlRow } from '../KeyedControlRow';
import type { ControlContext } from '../settings-controls.type';

const EnvironmentSpriteRow = ({ settings, onChange, disabled, sprite }: ControlContext & { sprite: typeof ENVIRONMENT_SPRITES[number] }) => {
  const t = useT();
  const { id, before, after } = sprite;
  const enabled = settings.environmentSpriteToggles?.[id] ?? sprite.enabled;
  const waitsForGround = id === 'slidingTrap' && !settings.hdGround;
  const locked = disabled || waitsForGround || !(settings.bugFixToggles?.environmentSprites ?? settings.miscBugFixes);
  const choices = [
    { value: 'original', label: t('settings-improvements:preset.original'), preview: <Image src={publicAsset(before)} alt="" width={112} height={80} /> },
    { value: 'enhanced', label: t('settings-graphics:enhanced-sprites.enhanced'), preview: <Image src={publicAsset(after)} alt="" width={112} height={80} /> },
  ];
  const control = <PreviewSelector label={t(sprite.label.key)} value={enabled ? 'enhanced' : 'original'} options={choices} disabled={locked}
    onChange={(next) => onChange({ environmentSpriteToggles: { ...settings.environmentSpriteToggles, [id]: next === 'enhanced' } })} />;
  return <KeyedControlRow settingKey={`environmentSpriteToggles.${id}`} input={{ kind: 'custom', control }} disabled={locked} />;
};

export { EnvironmentSpriteRow };
