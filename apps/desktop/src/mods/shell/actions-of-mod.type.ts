/* @layer renderer-app @kind types */
import type { RendererModule } from '@drizztdourden08/brock-react';

type ActionParts = Pick<RendererModule, 'commands' | 'menu' | 'searchActions' | 'titleBarActions'>;

export type { ActionParts };
