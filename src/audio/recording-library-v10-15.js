export const RECORDING_CATEGORIES = Object.freeze(["ایده", "وکال اصلی", "بک‌وکال", "ادلیب", "ساز", "متفرقه"]);
const DB_NAME = "saeid-pro-studio-recording-library";
const DB_VERSION = 1;
const STORE = "recordings";

export function normalizeRecordingMetadata(input = {}) {
  const rawName = typeof input.name === "string" ? input.name.trim() : "";
  const name = (rawName || "ضبط جدید").slice(0, 80);
  const category = RECORDING_CATEGORIES.includes(input.category) ? input.category : "ایده";
  const createdAt = Number.isFinite(input.createdAt) && input.createdAt > 0 ? input.createdAt : Date.now();
  return { name, category, createdAt };
}

function createId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return "rec-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
}

function openDatabase() {
  if (typeof indexedDB === "undefined") return Promise.reject(new Error("ذخیره‌سازی محلی این مرورگر در دسترس نیست."));
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) {
        const store = db.createObjectStore(STORE, { keyPath: "id" });
        store.createIndex("createdAt", "createdAt", { unique: false });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("بازکردن کتابخانه ضبط‌ها ناموفق بود."));
    request.onblocked = () => reject(new Error("کتابخانه ضبط‌ها در برگه دیگری در حال به‌روزرسانی است."));
  });
}

function runTransaction(db, mode, action) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode);
    const store = tx.objectStore(STORE);
    let value;
    try { value = action(store); } catch (error) { reject(error); return; }
    tx.oncomplete = () => resolve(value?.result);
    tx.onerror = () => reject(tx.error || new Error("عملیات کتابخانه ضبط‌ها انجام نشد."));
    tx.onabort = () => reject(tx.error || new Error("عملیات کتابخانه ضبط‌ها لغو شد."));
  });
}

function metadataOnly(record) {
  const { blob, ...metadata } = record;
  return metadata;
}

export async function saveRecording(blob, input = {}) {
  if (!(blob instanceof Blob) || blob.size === 0) throw new TypeError("فایل ضبط خالی یا نامعتبر است.");
  const meta = normalizeRecordingMetadata(input);
  const record = {
    id: createId(),
    ...meta,
    mimeType: blob.type || "application/octet-stream",
    sizeBytes: blob.size,
    blob
  };
  const db = await openDatabase();
  try { await runTransaction(db, "readwrite", store => store.put(record)); }
  finally { db.close(); }
  return metadataOnly(record);
}

export async function listRecordings() {
  const db = await openDatabase();
  let records;
  try { records = await runTransaction(db, "readonly", store => store.getAll()); }
  finally { db.close(); }
  return (records || []).sort((a, b) => b.createdAt - a.createdAt).map(metadataOnly);
}

export async function getRecording(id) {
  const db = await openDatabase();
  let record;
  try { record = await runTransaction(db, "readonly", store => store.get(id)); }
  finally { db.close(); }
  return record || null;
}

export async function updateRecording(id, patch = {}) {
  const existing = await getRecording(id);
  if (!existing) throw new Error("ضبط موردنظر پیدا نشد.");
  const meta = normalizeRecordingMetadata({
    name: patch.name ?? existing.name,
    category: patch.category ?? existing.category,
    createdAt: existing.createdAt
  });
  const updated = { ...existing, ...meta };
  const db = await openDatabase();
  try { await runTransaction(db, "readwrite", store => store.put(updated)); }
  finally { db.close(); }
  return metadataOnly(updated);
}

export async function deleteRecording(id) {
  const db = await openDatabase();
  try { await runTransaction(db, "readwrite", store => store.delete(id)); }
  finally { db.close(); }
  return true;
}
