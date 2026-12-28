/* @layer shared-storage @kind constants */
import { PNG_MARK } from './png.constants';

const HEADER_NAME = 0x49484452;

const NAME_AT = PNG_MARK.length + 4;

const WIDTH_AT = NAME_AT + 4;

const HEIGHT_AT = WIDTH_AT + 4;

export { HEADER_NAME, HEIGHT_AT, NAME_AT, WIDTH_AT };
