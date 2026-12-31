/* @layer packages @kind constants */
const FILE_RE = /^```[a-z]+ (\S+)\n([\s\S]*?)^```$/gm;
const CODE_RE = /^```js\n([\s\S]*?)^```$/gm;
const PACK_RE = /^Pack: `([^`]+)` from `([^`]+)`$/gm;
const EXPECTED_RE = /^It .+\. Expected: `([^`]+)`\.$/m;

export { CODE_RE, EXPECTED_RE, FILE_RE, PACK_RE };
