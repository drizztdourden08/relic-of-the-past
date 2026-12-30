/* @layer packages @kind constants */
const LOOPBACK_SERVER = /^(?:wss?:\/\/)?(?:localhost|127(?:\.\d{1,3}){3}|\[::1\])(?::|\/|$)/i;

const PORT_AT_END = /:(\d{1,5})$/;

export { LOOPBACK_SERVER, PORT_AT_END };
