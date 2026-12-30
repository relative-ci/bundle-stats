import { createReadStream } from 'fs';
import { chain } from 'stream-chain';
import { parserStream } from 'stream-json';
import Assembler from 'stream-json/assembler.js';

export const readJSONStream = <T = unknown>(filepath: string): Promise<T> =>
  new Promise((resolve, reject) => {
    const pipeline = chain([createReadStream(filepath), parserStream()]);
    pipeline.on('error', reject);
    Assembler.connectTo<T>(pipeline, { onDone: (asm) => resolve(asm.current as T) });
  });
