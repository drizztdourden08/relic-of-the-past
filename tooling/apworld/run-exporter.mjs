/* @layer tooling-scripts @kind logic */
import { createSsrServer } from '@rotp/ssr-server';
import { ROOT } from './apworld.constants.mjs';
import { readExportMessages } from './read-export-messages.mjs';

const BARREL = '/packages/randomizer/src/archipelago/index.ts';

const runExporter = async () => {
  const server = await createSsrServer(ROOT);
  try {
    const {
      exportRotpWorld, setExportOptionMessages, AP_GAME, AP_WORLD_VERSION, SUPPORTED_AP_VERSIONS,
    } = await server.ssrLoadModule(BARREL);
    setExportOptionMessages(readExportMessages());
    return {
      files: exportRotpWorld(),
      game: AP_GAME,
      worldVersion: AP_WORLD_VERSION,
      apVersions: [...SUPPORTED_AP_VERSIONS],
    };
  } finally {
    await server.close();
  }
};

export { runExporter };
