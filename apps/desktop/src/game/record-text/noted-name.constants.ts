/* @layer renderer-app @kind constants */
const BRACKET_NOTE = /^(.*?)(\s*[(\uff08])(.*)([)\uff09])\s*$/;

const NUMBER_NOTE = /^(.*?\D)(\s*)(\d+)()$/;

export { BRACKET_NOTE, NUMBER_NOTE };
