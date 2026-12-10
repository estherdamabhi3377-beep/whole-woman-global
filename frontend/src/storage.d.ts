export type StoragePort = Pick<Storage, "getItem" | "setItem" | "removeItem">;
export function writeRecordsTransactional(storage: StoragePort, records: Record<string, string>): boolean;
export function removeRecordsTransactional(storage: StoragePort, keys: string[]): boolean;
