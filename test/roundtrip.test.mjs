import { test } from "node:test";
import assert from "node:assert/strict";
import { ShardTSDB } from "../dist/index.js";

test("epoch-ms timestamps and integer values round-trip through blocks", async () => {
  const db = new ShardTSDB({ backend: "memory", blockSize: 32 });
  const tags = { device: "test" };
  const t0 = 1_700_000_000_000;
  const tss = [];
  const vals = [];
  for (let i = 0; i < 64; i++) {
    tss.push(t0 + i * 1000);
    vals.push(20 + (i % 5));
  }
  await db.putBatch("temp", tags, tss, vals);
  await db.flushAll();

  const range = await db.range("temp", tags, t0, t0 + 63_000);
  assert.equal(range.tss.length, 64);
  assert.deepEqual(range.tss, tss);
  assert.deepEqual(range.vals, vals);

  const last = await db.last("temp", tags, 5);
  assert.equal(last.vals.length, 5);
  assert.deepEqual(last.vals, vals.slice(-5));

  const windowed = await db.range("temp", tags, t0 + 10_000, t0 + 19_000);
  assert.equal(windowed.tss.length, 10);
  assert.equal(windowed.tss[0], t0 + 10_000);
});
