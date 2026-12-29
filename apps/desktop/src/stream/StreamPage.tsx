/* @layer renderer-app @kind component */
import { useMemo } from 'react';
import { I18nProvider } from '@drizztdourden08/brock-react';
import { routeByPath } from '@rotp/stream-views';
import { gameI18n } from '@app/shell/game-locale';
import { useFeed } from './behavior/useFeed';
import { RouteStage } from './RouteStage';

const StreamPage = () => {
  const route = useMemo(() => routeByPath(window.location.pathname), []);
  useFeed();
  if (!route) return null;

  return (
    <I18nProvider i18n={gameI18n} document={false}>
      <RouteStage route={route} />
    </I18nProvider>
  );
};

export { StreamPage };
