/* @layer renderer-app @kind component */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { PageProps, ScreenMeta } from '@drizztdourden08/brock-react';
import { isSignedIn } from '@app/shell/show-rules';
import { itemParam } from '@app/views/Store/behavior/item-param';
import { StoreCatalogueView } from '@app/views/Store/sub-components/StoreCatalogueView';

const meta: ScreenMeta = { title: msg('views-store:screen.names'), icon: 'tag', showHeader: true, order: 5, fill: true, when: isSignedIn, keywords: ['rename', 'item names', 'names pack'] };

const NamesPage = (props: PageProps) => <StoreCatalogueView kind="names" item={itemParam(props.params)} />;

export default NamesPage;
export { meta };
