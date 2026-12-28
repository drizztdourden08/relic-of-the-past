/* @layer renderer-app @kind entry */
import '@drizztdourden08/tessera/tokens.css';
import '../../.brock/palette.css';
import '../theme.css';
import '../hud/hud.css';
import '@app/views/GameView/GameView.css';
import '@app/views/GameLayer/GameLayer.css';
import '@app/views/GameOverlay/GameOverlay.css';
import '@app/views/CheckToasts/CheckToasts.css';
import './stream.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { preparePage } from './prepare-page';
import { StreamPage } from './StreamPage';

preparePage();

createRoot(document.getElementById('stream-root') as HTMLElement).render(
  <StrictMode>
    <StreamPage />
  </StrictMode>,
);
