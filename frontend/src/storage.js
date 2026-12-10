export function writeRecordsTransactional(storage, records) {
  let previous;
  try { previous = new Map(Object.keys(records).map((key) => [key, storage.getItem(key)])); }
  catch { return false; }
  try {
    for (const [key, value] of Object.entries(records)) storage.setItem(key, value);
    return true;
  } catch {
    for (const [key, value] of previous) {
      try { if (value === null) storage.removeItem(key); else storage.setItem(key, value); }
      catch { /* Best-effort rollback if browser storage continues rejecting operations. */ }
    }
    return false;
  }
}
export function removeRecordsTransactional(storage, keys) {
  let previous;
  try { previous = new Map(keys.map((key) => [key, storage.getItem(key)])); }
  catch { return false; }
  try {
    for (const key of keys) storage.removeItem(key);
    return true;
  } catch {
    for (const [key, value] of previous) {
      try { if (value !== null) storage.setItem(key, value); }
      catch { /* Best-effort rollback if browser storage continues rejecting operations. */ }
    }
    return false;
  }
}
