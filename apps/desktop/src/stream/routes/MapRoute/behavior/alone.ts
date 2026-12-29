/* @layer renderer-app @kind logic */
import type { HudContainer } from '@rotp/hud';

const alone = (node: HudContainer): HudContainer => ({
  kind: 'container', id: 'only-map', layout: 'grid', columns: ['fill'], rows: ['fill'], justifyItems: 'center', alignItems: 'center',
  size: { w: 'fill', h: 'fill' },
  children: [{
    ...node, visible: true, margin: {}, place: { column: 1, row: 1 }, justifySelf: 'center', alignSelf: 'center', opacity: 1,
  }],
});

export { alone };
