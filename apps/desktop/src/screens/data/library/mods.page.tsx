/* @layer renderer-app @kind component */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { ScreenMeta } from '@drizztdourden08/brock-react';
import { isExperimental } from '@app/shell/show-rules';
import { ModsPage } from '@app/views/ModsPage';

const meta: ScreenMeta = { title: msg('mods:title'), icon: 'package', showHeader: true, order: 4, when: isExperimental, keywords: ['mod', 'mods', 'manager', 'addon', 'extension', 'plugin', 'script'] };

const LibraryModsPage = () => <ModsPage />;

export default LibraryModsPage;
export { meta };
