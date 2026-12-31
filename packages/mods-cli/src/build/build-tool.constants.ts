/* @layer packages @kind constants */
const OUT_NAMES = {
  tool: 'rotp-mod.mjs', guide: 'GUIDE.md', types: 'rotp-mod.d.ts', readme: 'README.md', licences: 'LICENCES.md', zip: 'rotp-mod.zip', sum: 'rotp-mod.zip.sha256',
} as const;

const README = `# rotp-mod {version}

The tool that makes mods for Relic of the Past. It belongs to version {version} of the app.

It is one file, rotp-mod.mjs, and needs Node 22 or newer. Nothing has to be installed, and it never goes online.

    node rotp-mod.mjs new my-mod --from page
    node rotp-mod.mjs check my-mod
    node rotp-mod.mjs pack my-mod

GUIDE.md is the complete guide: every field, every event, every call, all limits, and one whole example of every kind of mod. The same text comes from "node rotp-mod.mjs guide --all".

| File | What it is |
|---|---|
| rotp-mod.mjs | the tool |
| GUIDE.md | the guide |
| rotp-mod.d.ts | the types of all calls, for an editor. "new" puts it into every mod |
| LICENCES.md | the licences of the tool and of what is inside it |
`;

const ZIP_DATE = new Date(Date.UTC(1980, 0, 1));

export { OUT_NAMES, README, ZIP_DATE };
