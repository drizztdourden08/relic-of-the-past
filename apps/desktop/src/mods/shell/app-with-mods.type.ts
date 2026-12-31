/* @layer renderer-app @kind types */
import type { RendererModule, ScreenTree, WidgetDef } from '@drizztdourden08/brock-react';

interface AppParts {
  modules: RendererModule[];
  screenTree: ScreenTree;
  widgets: readonly WidgetDef[];
}

export type { AppParts };
