/* @layer bridge-wasm @kind logic */
const halfOf = (data: Float32Array): Uint16Array => new Uint16Array(new Float16Array(data).buffer);

export { halfOf };
