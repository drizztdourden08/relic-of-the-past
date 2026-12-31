/* @layer packages @kind logic */
import type { ModManifest } from '../manifest/mod-manifest.type';

const colourClaims = ({ adds: { colours } }: ModManifest): string[] => Object.keys(colours).map((name) => `colour:${name}`);

export { colourClaims };
