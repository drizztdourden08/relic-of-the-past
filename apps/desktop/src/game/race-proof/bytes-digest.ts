/* @layer renderer-lib @kind logic */
const bytesDigest = async (bytes: BufferSource): Promise<string> =>
  [...new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))].map((value) => value.toString(16).padStart(2, '0')).join('');

export { bytesDigest };
