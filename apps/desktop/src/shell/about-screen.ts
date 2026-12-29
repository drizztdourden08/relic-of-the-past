/* @layer renderer-app @kind config */
import { createElement } from 'react';
import { defineScreen } from '@drizztdourden08/brock-react';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { AboutScreen } from '@app/views/AboutScreen';

const aboutScreen = defineScreen({
  id: 'about',
  title: msg('brock-app:screens.about'),
  icon: 'info',
  layer: 'own',
  header: 'none',
  requiresProfile: false,
  render: ({ close }) => createElement(AboutScreen, { onClose: close }),
});

export { aboutScreen };
