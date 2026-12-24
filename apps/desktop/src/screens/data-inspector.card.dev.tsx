/* @layer renderer-app @kind component */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { ScreenMeta } from '@drizztdourden08/brock-react';
import { DataInspector } from '@app/views/DataInspector';

const meta: ScreenMeta = { title: msg('views-data-inspector:list.title'), icon: 'search', bare: true, menu: 'Advanced', requiresProfile: false, keywords: ['dataset', 'records', 'checks', 'screens', 'actors', 'inspector'] };

const DataInspectorCard = () => <DataInspector />;

export default DataInspectorCard;
export { meta };
