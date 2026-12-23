import assert from 'node:assert';
import { describe, it } from 'node:test';

import { parseMetadata, SourceAwsS3 } from '../index.js';

describe('SourceAwsS3', () => {
  it('should create s3 links from string url', () => {
    assert.equal(new SourceAwsS3('s3://foo/bar.txt').url.href, 's3://foo/bar.txt');
  });

  it('should not expose "client" for logging', () => {
    const source = new SourceAwsS3('s3://foo/bar.txt');
    const keys = Object.keys(source);
    assert.equal(keys.includes('client'), false);
    assert.notEqual(source.client.config, null);
  });
});

describe('parseMetadata', () => {
  it('should keep the size of empty objects', () => {
    assert.equal(parseMetadata({ ContentLength: 0 }).size, 0);
  });

  it('should not set a size when it is unknown', () => {
    assert.equal('size' in parseMetadata({}), false);
  });
});
