// Pages serves the compressed files as ordinary downloads. Keep decoding off the game thread.
import init, {DecompressStream, BrotliStreamResultCode as Code} from './brotli/brotli_dec_wasm.js';

const decoder = init();
async function download(name, size) {
  const response = await fetch(name + '.br?v=' + size);
  if (!response.ok) throw new Error(name + ' HTTP ' + response.status);
  const bytes = new Uint8Array(size);
  const reader = response.body.getReader();
  const decoded = response.headers.get('Content-Encoding') === 'br';
  await decoder;
  const stream = decoded ? null : new DecompressStream();
  let offset = 0;
  let code;
  try {
    for (;;) {
      const {value, done} = await reader.read();
      if (done) break;
      if (decoded) {
        bytes.set(value, offset);
        offset += value.length;
      } else {
        let pos = 0;
        do {
          const part = stream.decompress(value.subarray(pos), 256 * 1024);
          const output = part.buf;
          pos += part.input_offset;
          code = part.code;
          part.free();
          bytes.set(output, offset);
          offset += output.length;
        } while (code === Code.NeedsMoreOutput);
      }
      postMessage({name, offset});
    }
    if (offset !== size || (!decoded && code !== Code.ResultSuccess)) throw new Error('Incomplete ' + name);
    postMessage({name, data:bytes.buffer}, [bytes.buffer]);
  } finally {
    stream?.free();
  }
}
onmessage = ({data}) => {
  Promise.all(Object.entries(data).map(([name, size]) => download(name, size)))
    .catch(error => postMessage({error:String(error)}));
};
