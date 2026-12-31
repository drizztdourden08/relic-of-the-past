/* @layer packages @kind constants */
const SCRIPT_RE = /<script>([\s\S]*?)<\/script>/;
const BOOT_LINE = 'await import(data.address)';
const PAGE_RE = /const page = \{([\s\S]*?)\n {4}\};/;
const PAGE_CALL_RE = /^ {6}(\w+):/gm;

export { BOOT_LINE, PAGE_CALL_RE, PAGE_RE, SCRIPT_RE };
