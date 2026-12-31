/* @layer packages @kind constants */
const FILE_RE = /^```[a-z]+ (\S+)\n([\s\S]*?)^```$/gm;
const HEAD_RE = /^<!--.*-->\n# .*\n+/;

export { FILE_RE, HEAD_RE };
