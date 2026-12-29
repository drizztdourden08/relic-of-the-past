/* @layer renderer-other @kind constants */
import { Directory } from '@capacitor/filesystem';

const DIR = Directory.Data;

const CONNECT_TIMEOUT_MS = 20000;
const DOWNLOAD_PART_BYTES = 4 * 1024 * 1024;

const HTTP_PARTIAL = 206;
const HTTP_ERRORS_FROM = 400;

export { CONNECT_TIMEOUT_MS, DIR, DOWNLOAD_PART_BYTES, HTTP_ERRORS_FROM, HTTP_PARTIAL };
