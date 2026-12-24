/* @layer renderer-components @kind logic */
import type { HudLayout } from '@rotp/hud';
import type { HiddenPart, SampleValues } from './hidden-part.type';
import { pageTests } from './page-tests';
import { passesTests } from './passes-tests';
import { solveValues } from './solve-values';

const hiddenPage = (
  layout: HudLayout, screen: string, element: string, settable: SampleValues,
): HiddenPart | null => {
  const tests = pageTests(layout, screen);
  if (passesTests(tests, settable)) return null;
  const values = solveValues({ tests, scope: settable, settable, accepts: () => true });
  return { screen, element, isShown: true, place: null, values };
};

export { hiddenPage };
