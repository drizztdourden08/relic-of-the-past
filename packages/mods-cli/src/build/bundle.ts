/* @layer packages @kind logic */
import { build } from 'esbuild';
import { globPlugin } from './glob-plugin';
import { rawPlugin } from './raw-plugin';
import type { BundleFacts } from './bundle.type';

const NODE_REQUIRE = "import { createRequire as rotpCreateRequire } from 'node:module';\nconst require = rotpCreateRequire(import.meta.url);";

const bundle = async (entry: string, outfile: string, { version, hudMessages, iconNames, refusedSprites }: BundleFacts): Promise<string[]> => {
  const { metafile } = await build({
    metafile: true,
    entryPoints: [entry],
    outfile,
    bundle: true,
    format: 'esm',
    platform: 'node',
    target: 'node22',
    charset: 'utf8',
    legalComments: 'none',
    logLevel: 'warning',
    loader: { '.svg': 'text', '.wasm': 'binary' },
    define: { ROTP_APP_VERSION: JSON.stringify(version), ROTP_HUD_MESSAGES: JSON.stringify(hudMessages), ROTP_ICON_NAMES: JSON.stringify(iconNames), ROTP_REFUSED_SPRITES: JSON.stringify(refusedSprites) },
    banner: { js: NODE_REQUIRE },
    plugins: [rawPlugin, globPlugin],
  });
  return Object.values(metafile.outputs).flatMap(({ inputs }) => Object.keys(inputs).filter((file) => (inputs[file]?.bytesInOutput ?? 0) > 0));
};

export { bundle };
