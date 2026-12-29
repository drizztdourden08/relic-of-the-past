/* @layer renderer-app @kind component */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { ScreenMeta } from '@drizztdourden08/brock-react';
import { HideAndSeek } from '@app/views/HideAndSeek';

const meta: ScreenMeta = { title: msg('hide-and-seek:title'), icon: 'eye-off', developer: true, keywords: ['hide', 'seek', 'round', 'players', 'picture'] };

const HideAndSeekCard = () => <HideAndSeek />;

export default HideAndSeekCard;
export { meta };
