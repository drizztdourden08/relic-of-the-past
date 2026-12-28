/* @layer renderer-app @kind component */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { ScreenMeta } from '@drizztdourden08/brock-react';
import { isExperimental } from '@app/shell/show-rules';
import { SpriteStudio, useSampleHost } from '@app/views/SpriteStudio';

const meta: ScreenMeta = { title: msg('views-sprite-studio:title'), icon: 'image', bare: true, menu: 'Advanced', when: isExperimental, keywords: ['sprite', 'sprites', 'pack', 'pixel', 'art', 'studio'] };

const SpriteStudioCard = () => {
  const host = useSampleHost();

  return <SpriteStudio host={host} />;
};

export default SpriteStudioCard;
export { meta };
