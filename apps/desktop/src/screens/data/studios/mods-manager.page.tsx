/* @layer renderer-app @kind component */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { ScreenMeta } from '@drizztdourden08/brock-react';
import { ModsPage } from '@app/views/ModsPage';
import { meta as libraryMeta } from '../library/mods.page';

const meta: ScreenMeta = { ...libraryMeta, title: msg('mods:title'), icon: 'package', order: 7, menu: false };

const StudiosModsPage = () => <ModsPage />;

export default StudiosModsPage;
export { meta };
