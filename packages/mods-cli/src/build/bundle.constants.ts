/* @layer packages @kind constants */
const NODE_REQUIRE = "import { createRequire as rotpCreateRequire } from 'node:module';\nconst require = rotpCreateRequire(import.meta.url);";

export { NODE_REQUIRE };
