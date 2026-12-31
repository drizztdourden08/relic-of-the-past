/* @layer renderer-app @kind config */
import { widgetsFromFiles } from '@drizztdourden08/brock-react';
import type { ModRow } from '../mod-rows.type';
import { musicWidget } from './music-widget';

const ownRows: readonly ModRow[] = widgetsFromFiles([musicWidget]).map((widget) => ({ id: `widget:${widget.id}`, kind: 'widget', widget }));

export { ownRows };
