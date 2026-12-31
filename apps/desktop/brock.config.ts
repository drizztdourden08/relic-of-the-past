/* @layer root-config @kind config */
import { defineBrockConfig } from '@drizztdourden08/brock-build/config';
import type { WorkflowStep } from '@drizztdourden08/brock-build/config';

const wasmCoreSteps: WorkflowStep[] = [
  {
    name: 'Read the pinned Emscripten version',
    shell: 'bash',
    run: `echo "EMSDK_VERSION=$(node -p "require('./package.json').config.emsdk")" >> "$GITHUB_ENV"`,
  },
  { name: 'Set up Emscripten', uses: 'emscripten-core/setup-emsdk@v16', with: { version: '${{ env.EMSDK_VERSION }}' } },
  {
    name: "Give Emscripten's Python its port downloader",
    shell: 'bash',
    run: `"$EMSDK_PYTHON" -m ensurepip --default-pip || true
if ! "$EMSDK_PYTHON" -m pip install --disable-pip-version-check requests; then
  echo "::warning::no pip in emsdk python; a cold ports cache will fail"
fi`,
  },
  { name: 'Build the wasm core', shell: 'bash', run: 'pnpm run ensure-wasm' },
  { name: 'Build the Archipelago world packages', shell: 'bash', run: 'pnpm run ensure-apworld' },
];

const buildModTool: WorkflowStep = { name: 'Build the command line tool for mods', shell: 'bash', run: 'pnpm --filter @rotp/mods-cli build' };

const tryModTool: WorkflowStep = { name: 'Make, check and pack mods with it', shell: 'bash', run: 'pnpm --filter @rotp/mods-cli verify' };

const shipModTool: WorkflowStep = {
  name: 'Ship the command line tool for mods',
  platforms: ['linux'],
  shell: 'bash',
  run: 'cp build/mods-cli/rotp-mod.zip build/mods-cli/rotp-mod.zip.sha256 build/mods-cli/rotp-mod.zip.sigstore.json upload/',
};

const releaseInputSteps: WorkflowStep[] = [
  { name: 'Check the save state format is registered', jobs: 'build-windows', shell: 'bash', run: 'node tooling/state-format/check-state-format.mjs' },
  {
    name: 'Fetch the private dataset',
    shell: 'bash',
    secrets: ['VAULT_TOKEN'],
    run: `git clone --depth 1 "https://x-access-token:$VAULT_TOKEN@github.com/drizztdourden08/rotp-vault.git" ../rotp-vault
node tooling/vault/sync.mjs --force-pull`,
  },
  { name: 'Verify the dataset landed', shell: 'bash', run: 'node tooling/vault/check-dataset.mjs' },
];

const macosBuildMemory: WorkflowStep = {
  name: 'Raise the memory limit of the macOS build',
  platforms: ['macos'],
  shell: 'bash',
  run: 'echo "npm_config_node_options=--max-old-space-size=4096" >> "$GITHUB_ENV"',
};

const publishStateFormat: WorkflowStep = {
  name: 'Publish the save state format',
  platforms: ['windows'],
  shell: 'bash',
  run: 'node tooling/state-format/check-state-format.mjs --emit upload',
};

const shipArchipelagoBuilds: WorkflowStep = {
  name: 'Ship the Archipelago world packages',
  platforms: ['linux'],
  shell: 'bash',
  run: 'cp build/archipelago/* upload/',
};

const writeBuildList = (packages: string): string =>
  `pnpm --filter @rotp/build-code write-list "$GITHUB_WORKSPACE/upload" "\${{ needs.prepare.outputs.version }}" ${packages}`;

const listOfficialBuilds: WorkflowStep[] = [
  { name: 'List the official Windows build', platforms: ['windows'], shell: 'bash', run: writeBuildList('"$GITHUB_WORKSPACE/apps/desktop/release/win-unpacked"') },
  { name: 'List the official macOS build', platforms: ['macos'], shell: 'bash', run: writeBuildList('"$GITHUB_WORKSPACE"/apps/desktop/release/mac*/') },
  {
    name: 'List the official Linux builds',
    platforms: ['linux'],
    shell: 'bash',
    run: `dpkg-deb -x "$APP_DIR"/release/*.deb "$RUNNER_TEMP/deb"
chmod +x upload/*.AppImage
(cd "$RUNNER_TEMP" && "$GITHUB_WORKSPACE"/upload/*.AppImage --appimage-extract > /dev/null)
${writeBuildList('"$RUNNER_TEMP/deb" "$RUNNER_TEMP/squashfs-root"')}`,
  },
  { name: 'List the official Android build', platforms: ['android'], shell: 'bash', run: writeBuildList('"$GITHUB_WORKSPACE/upload/rotp-android.apk"') },
  {
    name: 'Attest the list of official builds',
    jobs: ['build-windows', 'build-macos', 'build-linux'],
    uses: 'actions/attest-build-provenance@4d101475d8b20a2381f78447822ac1eab6504dd8',
    with: { 'subject-path': 'upload/builds-*.json' },
    permissions: { 'id-token': 'write', attestations: 'write' },
  },
];

const bundleWorldProof: WorkflowStep = {
  name: 'Bundle the world proof beside each shipped apworld',
  shell: 'bash',
  run: `for dir in apps/desktop/public/archipelago/*/; do
  cp build/archipelago/relic_of_the_past.apworld.sigstore.json "\${dir}relic_of_the_past.apworld.sigstore.json"
done`,
};

export default defineBrockConfig({
  product: {
    id: 'relic-of-the-past',
    name: 'Relic of the Past',
    appId: 'com.relicofthepast.app',
    ports: { base: 1991 },
    description: 'A desktop port of A Link to the Past, built on a decompiled C core in WebAssembly.',
    author: { name: 'drizztdourden_', email: 'drizztdourden08@users.noreply.github.com' },
    copyright: 'Copyright (c) 2026 drizztdourden_',
    linuxCategory: 'Game',
    window: { sandbox: true, titleBar: { mobile: false } },
    profilesRoute: 'data/profiles',
    repo: { owner: 'drizztdourden08', name: 'relic-of-the-past' },
    artifactPrefix: 'rotp-',
    protocols: [{ scheme: 'relic-of-the-past', name: 'Relic of the Past' }],
    fileAssociations: [
      { ext: 'msul', name: 'Music Pack', description: 'Relic of the Past music pack', progId: 'RelicOfThePast.MusicPack', mimeType: 'application/x-msul', icon: 'msul' },
      { ext: 'rsp', name: 'Character Sprite', description: 'Relic of the Past character sprite', progId: 'RelicOfThePast.SpritePack', mimeType: 'application/x-rsp' },
      { ext: 'rlang', name: 'Language Set', description: 'Relic of the Past language set', progId: 'RelicOfThePast.LanguageSet', mimeType: 'application/x-rlang' },
      { ext: 'rnames', name: 'Names Pack', description: 'Relic of the Past names pack', progId: 'RelicOfThePast.NamesPack', mimeType: 'application/x-rnames' },
      { ext: 'rhud', name: 'HUD Pack', description: 'Relic of the Past HUD pack', progId: 'RelicOfThePast.HudPack', mimeType: 'application/x-rhud' },
      { ext: 'rspr', name: 'Sprite Pack', description: 'Relic of the Past sprite pack', progId: 'RelicOfThePast.SpriteReplacementPack', mimeType: 'application/x-rspr' },
      { ext: 'rmod', name: 'Mod', description: 'Relic of the Past mod', progId: 'RelicOfThePast.Mod', mimeType: 'application/x-rmod' },
    ],
    icons: { brand: 'rotp', wordmark: { src: './logos/wordmark.svg', rendering: 'pixelated' } },
    dataDirs: ['assets', 'roms', 'profiles', 'config', 'msu', 'languages', 'names', 'sprites', 'link-sprites', 'hud-packs', 'sprite-packs', 'mods', 'mod-files'],
    schemes: [{ scheme: 'app-sprite', dir: 'sprites' }, { scheme: 'app-debug-capture', stream: true }, { scheme: 'rotp-mod', stream: true }],
    moduleOptions: { i18n: { fallback: 'base' } },
  },
  targets: ['desktop', 'android', 'web'],
  modules: ['updater', 'secrets', 'display', 'tools', 'catalog', 'port-kit', 'input', 'mcp', 'randomizer', 'i18n'],
  build: {
    nodePolyfills: { globals: { Buffer: true, process: true } },
    optimizeDeps: {
      include: [
        'vite-plugin-node-polyfills/shims/buffer',
        'vite-plugin-node-polyfills/shims/process',
        'vite-plugin-node-polyfills/shims/global',
      ],
      worker: ['fs', 'crypto', 'path', 'js-yaml'],
    },
    pages: ['src/stream/index.html', 'src/race-setup/index.html'],
  },
  packaging: {
    fileAssociations: {
      msul: { role: 'Editor' },
      rsp: { role: 'Editor' },
      rlang: { role: 'Editor' },
      rnames: { role: 'Editor' },
      rhud: { role: 'Editor' },
      rspr: { role: 'Editor' },
      rmod: { role: 'Editor' },
    },
    velopackIcons: { windows: 'build/icons/icon.ico', linux: 'build/icons/png/icon-256.png' },
    portableZip: true,
  },
  gate: { scripts: ['generate:check', 'state-format', 'generate:gba-asset-index:check'], clangFormat: ['core/game-hooks'] },
  workflows: {
    steps: {
      ci: {
        beforeBuild: wasmCoreSteps,
        beforeTest: [
          { name: 'Analyze every file type', jobs: 'quality', run: 'node tooling/analyze/analyze.mjs --ci' },
          { ...buildModTool, jobs: 'quality' },
          { ...tryModTool, jobs: 'quality' },
        ],
      },
      release: {
        prepare: [
          { name: 'Check the save state format', run: 'node tooling/state-format/check-state-format.mjs' },
          { name: 'Analyze every file type', run: 'node tooling/analyze/analyze.mjs --ci' },
        ],
        beforePackage: [...wasmCoreSteps, ...releaseInputSteps, ...[buildModTool, tryModTool].map((step): WorkflowStep => ({ ...step, platforms: ['windows', 'macos', 'linux'] })), macosBuildMemory],
        afterPackage: [publishStateFormat, shipArchipelagoBuilds, shipModTool, ...listOfficialBuilds],
      },
    },
    attest: { stage: 'beforePackage', paths: ['build/archipelago/*.apworld', 'build/archipelago/archipelia.json', 'build/archipelago/archipelia.world.json', 'build/mods-cli/rotp-mod.zip'], perFile: true },
    afterAttest: [bundleWorldProof],
  },
});
