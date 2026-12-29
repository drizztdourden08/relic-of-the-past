/* @layer renderer-app @kind component */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { ScreenMeta } from '@drizztdourden08/brock-react';
import { StreamViews } from '@app/views/StreamViews';

const meta: ScreenMeta = { title: msg('stream-views:title'), icon: 'radio', bare: true, size: 'fill', menu: false, requiresProfile: false, keywords: ['stream', 'obs', 'browser source', 'overlay', 'capture'] };

const StreamViewsCard = () => <StreamViews />;

export default StreamViewsCard;
export { meta };
