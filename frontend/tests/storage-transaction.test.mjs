import test from "node:test";
import assert from "node:assert/strict";
import { writeRecordsTransactional, removeRecordsTransactional, writeRecordsTransactionalDetailed, removeRecordsTransactionalDetailed } from "../src/storage.js";

class FakeStorage {
  values = new Map();
  failGetKey = null;
  failSetKeyOnce = null;
  failRemoveKeyOnce = null;
  failRollbackSetKey = null;
  rollbackStarted = false;
  writes = [];
  removals = [];

  constructor(initial = {}) {
    for (const [key, value] of Object.entries(initial)) this.values.set(key, value);
  }
  getItem(key) {
    if (key === this.failGetKey) throw new DOMException("Storage read blocked", "SecurityError");
    return this.values.has(key) ? this.values.get(key) : null;
  }
  setItem(key, value) {
    this.writes.push(key);
    if (key === this.failSetKeyOnce) {
      this.failSetKeyOnce = null;
      this.rollbackStarted = true;
      throw new DOMException("Quota exceeded", "QuotaExceededError");
    }
    if (this.rollbackStarted && key === this.failRollbackSetKey) throw new DOMException("Storage remains unavailable", "QuotaExceededError");
    this.values.set(key, String(value));
  }
  removeItem(key) {
    this.removals.push(key);
    if (key === this.failRemoveKeyOnce) {
      this.failRemoveKeyOnce = null;
      this.rollbackStarted = true;
      throw new DOMException("Storage unavailable", "QuotaExceededError");
    }
    this.values.delete(key);
  }
}

test("transactional writes do not start if the preflight snapshot cannot be read", () => {
  const storage = new FakeStorage({ "wow-one": "old" });
  storage.failGetKey = "wow-two";
  assert.equal(writeRecordsTransactional(storage, { "wow-one": "new", "wow-two": "new-two" }), false);
  assert.deepEqual(storage.writes, []);
  assert.equal(storage.values.get("wow-one"), "old");
});

test("transactional writes restore previous values and remove newly created keys after a mid-write failure", () => {
  const storage = new FakeStorage({ "wow-one": "old" });
  storage.failSetKeyOnce = "wow-two";
  assert.equal(writeRecordsTransactional(storage, { "wow-one": "replacement", "wow-two": "new", "wow-three": "new-three" }), false);
  assert.equal(storage.values.get("wow-one"), "old");
  assert.equal(storage.values.has("wow-two"), false);
  assert.equal(storage.values.has("wow-three"), false);
});

test("transactional writes report failure when rollback itself is blocked", () => {
  const storage = new FakeStorage({ "wow-one": "old" });
  storage.failSetKeyOnce = "wow-two";
  storage.failRollbackSetKey = "wow-one";
  assert.equal(writeRecordsTransactional(storage, { "wow-one": "replacement", "wow-two": "new" }), false);
  // Recovery is explicitly best-effort when the browser continues rejecting storage writes.
  assert.equal(storage.values.get("wow-one"), "replacement");
});

test("transactional deletion does not start if the preflight snapshot cannot be read", () => {
  const storage = new FakeStorage({ "wow-one": "one", "wow-two": "two" });
  storage.failGetKey = "wow-two";
  assert.equal(removeRecordsTransactional(storage, ["wow-one", "wow-two"]), false);
  assert.deepEqual(storage.removals, []);
  assert.equal(storage.values.get("wow-one"), "one");
});

test("transactional deletion restores already removed records after a mid-delete failure", () => {
  const storage = new FakeStorage({ "wow-one": "one", "wow-two": "two", "unrelated-setting": "keep" });
  storage.failRemoveKeyOnce = "wow-two";
  assert.equal(removeRecordsTransactional(storage, ["wow-one", "wow-two"]), false);
  assert.equal(storage.values.get("wow-one"), "one");
  assert.equal(storage.values.get("wow-two"), "two");
  assert.equal(storage.values.get("unrelated-setting"), "keep");
});


test("transactional deletion reports failure when restoring a removed record is blocked", () => {
  const storage = new FakeStorage({ "wow-one": "one", "wow-two": "two" });
  storage.failRemoveKeyOnce = "wow-two";
  storage.failRollbackSetKey = "wow-one";
  assert.equal(removeRecordsTransactional(storage, ["wow-one", "wow-two"]), false);
  // A browser that rejects the recovery write can leave a partially restored state.
  assert.equal(storage.values.has("wow-one"), false);
  assert.equal(storage.values.get("wow-two"), "two");
});

test("detailed transactional writes distinguish a complete rollback from an incomplete rollback", () => {
  const recovered = new FakeStorage({ "wow-one": "old" });
  recovered.failSetKeyOnce = "wow-two";
  assert.deepEqual(writeRecordsTransactionalDetailed(recovered, { "wow-one": "replacement", "wow-two": "new" }), {
    ok: false,
    status: "rolled_back"
  });

  const incomplete = new FakeStorage({ "wow-one": "old" });
  incomplete.failSetKeyOnce = "wow-two";
  incomplete.failRollbackSetKey = "wow-one";
  assert.deepEqual(writeRecordsTransactionalDetailed(incomplete, { "wow-one": "replacement", "wow-two": "new" }), {
    ok: false,
    status: "rollback_incomplete"
  });
});

test("detailed transactional deletion distinguishes a complete rollback from an incomplete rollback", () => {
  const recovered = new FakeStorage({ "wow-one": "one", "wow-two": "two" });
  recovered.failRemoveKeyOnce = "wow-two";
  assert.deepEqual(removeRecordsTransactionalDetailed(recovered, ["wow-one", "wow-two"]), {
    ok: false,
    status: "rolled_back"
  });

  const incomplete = new FakeStorage({ "wow-one": "one", "wow-two": "two" });
  incomplete.failRemoveKeyOnce = "wow-two";
  incomplete.failRollbackSetKey = "wow-one";
  assert.deepEqual(removeRecordsTransactionalDetailed(incomplete, ["wow-one", "wow-two"]), {
    ok: false,
    status: "rollback_incomplete"
  });
});

test("detailed transactions identify preflight failures without attempting writes or deletion", () => {
  const storage = new FakeStorage({ "wow-one": "one" });
  storage.failGetKey = "wow-one";
  assert.deepEqual(writeRecordsTransactionalDetailed(storage, { "wow-one": "replacement" }), {
    ok: false,
    status: "preflight_failed"
  });
  assert.deepEqual(removeRecordsTransactionalDetailed(storage, ["wow-one"]), {
    ok: false,
    status: "preflight_failed"
  });
  assert.deepEqual(storage.writes, []);
  assert.deepEqual(storage.removals, []);
});
