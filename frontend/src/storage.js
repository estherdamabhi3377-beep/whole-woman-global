function restoreRecords(storage, previous, mode) {
  let rollbackComplete = true;
  for (const [key, value] of previous) {
    try {
      if (mode === "write" && value === null) storage.removeItem(key);
      else if (value !== null) storage.setItem(key, value);
    } catch {
      // Best-effort rollback: continue restoring other records if one recovery write fails.
      rollbackComplete = false;
    }
  }
  return rollbackComplete;
}

export function writeRecordsTransactionalDetailed(storage, records) {
  let previous;
  try {
    previous = new Map(Object.keys(records).map((key) => [key, storage.getItem(key)]));
  } catch {
    return { ok: false, status: "preflight_failed" };
  }

  try {
    for (const [key, value] of Object.entries(records)) storage.setItem(key, value);
    return { ok: true, status: "committed" };
  } catch {
    const rollbackComplete = restoreRecords(storage, previous, "write");
    return { ok: false, status: rollbackComplete ? "rolled_back" : "rollback_incomplete" };
  }
}

export function removeRecordsTransactionalDetailed(storage, keys) {
  let previous;
  try {
    previous = new Map(keys.map((key) => [key, storage.getItem(key)]));
  } catch {
    return { ok: false, status: "preflight_failed" };
  }

  try {
    for (const key of keys) storage.removeItem(key);
    return { ok: true, status: "committed" };
  } catch {
    const rollbackComplete = restoreRecords(storage, previous, "remove");
    return { ok: false, status: rollbackComplete ? "rolled_back" : "rollback_incomplete" };
  }
}

// Keep the original boolean API for existing application callers.
export function writeRecordsTransactional(storage, records) {
  return writeRecordsTransactionalDetailed(storage, records).ok;
}

export function removeRecordsTransactional(storage, keys) {
  return removeRecordsTransactionalDetailed(storage, keys).ok;
}
