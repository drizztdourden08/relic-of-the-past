/* @layer renderer-app @kind config */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { ScreenMeta, SectionDef } from '@drizztdourden08/brock-react';
import { ENVIRONMENT_SPRITES } from '@app/game/environment-sprites/environment-sprites.constants';

const meta: ScreenMeta = { title: msg('settings-graphics:enhanced-sprites.title'), icon: 'image', order: 4, keywords: ['sprites', 'bush', 'trees', 'environment', 'doors', 'trap', 'spikes'] };

const sections: SectionDef[] = [{
  id: 'environment-art',
  title: msg('settings-graphics:enhanced-sprites.environment'),
  items: [
    { key: 'environmentSprites', label: msg('features:feature.environmentSprites.label'), description: msg('settings-graphics:enhanced-sprites.master') },
    ...ENVIRONMENT_SPRITES.map(({ id, label }) => ({
      key: `environmentSpriteToggles.${id}`,
      label,
      description: msg(`settings-graphics:sprite.${id}.description`),
    })),
  ],
}];

export default sections;
export { meta };
