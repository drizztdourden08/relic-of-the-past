/* @layer root-config @kind config */
import { resolve } from 'node:path';
import { defineBrockViteConfig } from '@drizztdourden08/brock-build/vite';

export default defineBrockViteConfig(import.meta.dirname, {
  renderer: { build: { rollupOptions: { input: { stream: resolve(import.meta.dirname, 'src/stream/index.html') } } } },
});
