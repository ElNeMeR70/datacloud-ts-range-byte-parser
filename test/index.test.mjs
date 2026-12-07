import test from 'node:test';
import assert from 'node:assert/strict';
import * as mod from '../index.mjs';

test('datacloud-ts-range-byte-parser', async () => {
  assert.deepEqual(mod.parseByteRange('bytes=0-99', 500), { start: 0, end: 99, length: 100 });
});
