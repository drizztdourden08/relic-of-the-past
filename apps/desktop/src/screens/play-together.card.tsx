/* @layer renderer-app @kind component */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { ScreenMeta } from '@drizztdourden08/brock-react';
import { PlayTogether } from '@app/views/PlayTogether';

const meta: ScreenMeta = { title: msg('play-together:title'), icon: 'users', keywords: ['together', 'co-op', 'players', 'shared', 'lobby'] };

const PlayTogetherCard = () => <PlayTogether />;

export default PlayTogetherCard;
export { meta };
