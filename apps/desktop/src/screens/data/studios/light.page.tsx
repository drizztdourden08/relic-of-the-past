/* @layer renderer-app @kind component */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { ScreenMeta } from '@drizztdourden08/brock-react';
import { LightStudio } from '@app/views/LightStudio';
import { useDataLibrary } from '@app/views/DataManager/behavior/useDataLibrary';

const meta: ScreenMeta = {
  title: msg('light-studio:title'),
  icon: 'sun',
  showHeader: true,
  order: 6,
  fill: true,
  devOnly: true,
  keywords: ['light', 'shadow', 'sun', 'height', 'lamp', 'studio', 'mood'],
};

const LightPage = () => {
  const { isGameRunning } = useDataLibrary();

  return <LightStudio isGameRunning={isGameRunning} />;
};

export default LightPage;
export { meta };
