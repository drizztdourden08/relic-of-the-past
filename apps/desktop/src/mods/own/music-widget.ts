/* @layer renderer-widgets @kind config */
import { lazyComponent } from '@drizztdourden08/brock-react';
import type { WidgetFile } from '@drizztdourden08/brock-react';
import { msg } from '@drizztdourden08/brock-core/i18n';

const musicWidget: WidgetFile = {
  id: 'music',
  component: lazyComponent(async () => ({ default: (await import('@app/views/MusicWidget')).MusicWidgetContent })),
  meta: {
    label: msg('widgets:music.label'),
    padding: 'none',
    icon: 'headphones',
    order: 8,
    defaultSide: 'right',
    defaultDockedSize: 420,
    defaultFloatingSize: { width: 420, height: 560 },
    context: 'game',
    devOnly: true,
  },
};

export { musicWidget };
