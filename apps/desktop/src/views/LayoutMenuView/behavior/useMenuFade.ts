/* @layer renderer-hud @kind hook */
import { useEffect, useMemo, useState } from 'react';
import { resolveValue } from '@rotp/hud';
import type { HudEnterExitTransition } from '@rotp/hud';
import { useReducedMotion } from '../../../compounds/HudNodeRenderer';
import { fadeStyle } from './fade-style';
import type { MenuFade, MenuFadeInput } from '../LayoutMenuView.type';

const durationOf = (spec: HudEnterExitTransition | undefined, reduced: boolean): number =>
  !spec || reduced ? 0 : Math.max(0, resolveValue(spec.duration, {}));

const useMenuFade = ({ open, enter, exit }: MenuFadeInput): MenuFade => {
  const reduced = useReducedMotion();
  const [drawn, setDrawn] = useState(false);
  const [shown, setShown] = useState(false);
  const [session, setSession] = useState(0);
  const leaving = durationOf(exit, reduced);

  useEffect(() => {
    if (!open) {
      setShown(false);
      const timer = setTimeout(() => setDrawn(false), leaving);
      return () => clearTimeout(timer);
    }
    setSession((count) => count + 1);
    setDrawn(true);
    let frame = requestAnimationFrame(() => { frame = requestAnimationFrame(() => setShown(true)); });
    return () => cancelAnimationFrame(frame);
  }, [leaving, open]);

  const spec = open ? enter : exit;
  const duration = durationOf(spec, reduced);
  const style = useMemo(() => fadeStyle(spec, shown, duration), [duration, shown, spec]);

  return { drawn, session, style };
};

export { useMenuFade };
