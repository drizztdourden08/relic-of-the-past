/* @layer renderer-components @kind component */
import { useEffect, useMemo, useRef } from 'react';
import { handleWidgetAction, useSettings } from '@drizztdourden08/brock-react';
import { Box, Canvas } from '@drizztdourden08/tessera/primitives';
import { useReducedMotion } from '@app/compounds/HudNodeRenderer';
import { useStyleVars } from '@app/hooks/useStyleVars';
import { PATH_ACTION } from '@app/path-guide';
import type { PathAsk } from '@app/path-guide';
import type { AppSettings } from '@app/settings.type';
import { usePathGuideStore } from '@app/stores/path-guide-store';
import { usePathRibbon } from './behavior/usePathRibbon';
import type { PathRibbonProps } from './PathRibbon.type';
import { PathNewsLine } from './sub-components/PathNewsLine';
import './PathRibbon.css';

const PathRibbon = ({ width, height }: PathRibbonProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { settings } = useSettings<AppSettings>();
  const isStill = useReducedMotion();
  const boxRef = useStyleVars(useMemo(() => ({ '--path-width': `${width}px`, '--path-height': `${height}px` }), [width, height]));
  usePathRibbon(canvasRef, { width, height }, settings, settings.pathMoves && !isStill);

  useEffect(() => {
    const stop = handleWidgetAction<PathAsk>(PATH_ACTION, ({ target, isOpen, tricks }) => usePathGuideStore.getState().ask(target, isOpen, tricks));
    return () => {
      stop();
      usePathGuideStore.getState().drop();
    };
  }, []);

  return (
    <Box ref={boxRef} className="game-layer__picture path-ribbon">
      <Canvas key={settings.pathLook} ref={canvasRef} className="path-ribbon__canvas" />
      <PathNewsLine showsScreens={settings.pathScreens} tellsHow={settings.pathHidden !== 'say'} />
    </Box>
  );
};

export { PathRibbon };
