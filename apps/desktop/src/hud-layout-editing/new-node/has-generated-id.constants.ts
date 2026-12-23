/* @layer renderer-components @kind constants */
const GENERATED_ID = /^(.+)-[0-9a-f]{6}$/;
const CONTAINER_PREFIXES: ReadonlySet<string> = new Set(['row', 'column', 'grid', 'overlay', 'ring']);

export { CONTAINER_PREFIXES, GENERATED_ID };
