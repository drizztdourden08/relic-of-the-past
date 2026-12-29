/* @layer renderer-app @kind component */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { ScreenMeta } from '@drizztdourden08/brock-react';
import { isExperimental } from '@app/shell/show-rules';
import { useSpritePackHost } from '@app/sprite-packs';
import { SpriteStudio } from '@app/views/SpriteStudio';

const meta: ScreenMeta = {
  title: msg('views-sprite-studio:title'),
  icon: 'image',
  showHeader: true,
  order: 5,
  fill: true,
  when: isExperimental,
  keywords: ['sprite', 'sprites', 'pack', 'pixel', 'art', 'studio', 'npc', 'enemy', 'boss'],
};

const SpritePacksPage = () => {
  const host = useSpritePackHost();

  return <SpriteStudio host={host} />;
};

export default SpritePacksPage;
export { meta };
