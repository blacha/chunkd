import assert from 'node:assert';
import { once } from 'node:events';
import { Readable } from 'node:stream';
import { describe, it } from 'node:test';

import type { S3Client } from '@aws-sdk/client-s3';

import { FsAwsS3 } from '../fs.s3.js';

describe('FsAwsS3 $response', () => {
  const url = new URL('s3://bucket/key');
  const res = { ContentLength: 10, Restore: 'ongoing-request="false"', $metadata: {} };

  function createFs(response: unknown): FsAwsS3 {
    return new FsAwsS3({ send: () => Promise.resolve(response) } as unknown as S3Client);
  }

  it('should expose the raw response from head()', async () => {
    const info = await createFs(res).head(url);
    assert.ok(info);
    assert.strictEqual(info.size, 10);
    assert.strictEqual(info.url, url);
    assert.strictEqual(info.$response?.Restore, 'ongoing-request="false"');
    assert.ok(!Object.keys(info).includes('$response'));
  });

  it('should expose the raw response from read()', async () => {
    const response = { ...res, Body: new Uint8Array([1, 2, 3]) };
    const buf = await createFs(response).read(url);
    assert.strictEqual(buf.$metadata?.url, url);
    assert.strictEqual(buf.$metadata?.$response, response);
    assert.ok(!Object.keys(buf.$metadata ?? {}).includes('$response'));
  });

  it('should expose the raw response from readStream()', async () => {
    const response = { ...res, Body: Readable.from([Buffer.from('abc')]) };
    const stream = createFs(response).readStream(url);
    stream.resume();
    await once(stream, 'end');
    assert.strictEqual(stream.$metadata?.url, url);
    assert.strictEqual(stream.$metadata?.$response, response);
  });
});
