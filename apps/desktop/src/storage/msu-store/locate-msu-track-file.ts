/* @layer renderer-lib @kind logic */
import { alttpMsuConfig, msu } from '@rotp/msu';
import { platformFiles } from '../platform-files';

const locateMsuTrackFile = (pack: string, fileName: string) => msu.locateTrackFile(alttpMsuConfig, platformFiles(), pack, fileName);

export { locateMsuTrackFile };
