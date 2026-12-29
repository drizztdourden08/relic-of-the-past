/* @layer renderer-components @kind component */
import { useEffect, useMemo, useRef } from 'react';
import { handleWidgetAction, useSettings } from '@drizztdourden08/brock-react';
import { Box, Canvas } from '@drizztdourden08/tessera/primitives';
import { useReducedMotion } from '@app/compounds/HudNodeRenderer';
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
  const style = useMemo(() => ({ width, height }), [width, height]);
  usePathRibbon(canvasRef, { width, height }, settings, settings.pathMoves && !isStill);

  useEffect(() => {
    const stop = handleWidgetAction<PathAsk>(PATH_ACTION, ({ target, isOpen }) => usePathGuideStore.getState().ask(target, isOpen));
    return () => {
      stop();
      usePathGuideStore.getState().drop();
    };
  }, []);

  return (
    <Box className="game-layer__picture path-ribbon" style={style}>
      <Canvas key={settings.pathLook} ref={canvasRef} className="path-ribbon__canvas" />
      <PathNewsLine showsScreens={settings.pathScreens} />
    </Box>
  );
};

export { PathRibbon };
