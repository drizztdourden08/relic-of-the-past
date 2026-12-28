/* @layer renderer-app @kind component */
import { useMemo } from 'react';
import { I18nProvider } from '@drizztdourden08/brock-react';
import { routeByPath } from '@rotp/stream-views';
import { useFeed } from './behavior/useFeed';
import { PAGE_TEXT } from './page-text.constants';
import { RouteStage } from './RouteStage';

const StreamPage = () => {
  const route = useMemo(() => routeByPath(window.location.pathname), []);
  useFeed();
  if (!route) return null;

  return (
    <I18nProvider i18n={PAGE_TEXT} document={false}>
      <RouteStage route={route} />
    </I18nProvider>
  );
};

export { StreamPage };
