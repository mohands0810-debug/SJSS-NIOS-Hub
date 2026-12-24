/**
 * Sri Jnanakshi Shubhodaya School — Local PDF Blob Storage (IndexedDB)
 * Stores uploaded PDF notes & homework attachments securely on-device
 * without hitting localStorage's ~5 MB limit.
 */

const DB_NAME = 'sjss_nios_pdf_db';
const DB_VERSION = 1;
const STORE_NAME = 'pdfs';
const MAX_PDF_BYTES = 15 * 1024 * 1024; // 15 MB safety limit per PDF

let dbPromise = null;

function openDb() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('Your browser does not support local PDF storage (IndexedDB).'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('Failed to open PDF storage.'));
  });
  return dbPromise;
}

export function validatePdfFile(file) {
  if (!file) return { ok: false, error: 'No file selected.' };
  const name = String(file.name || '').toLowerCase();
  const type = String(file.type || '').toLowerCase();
  if (!name.endsWith('.pdf') && type !== 'application/pdf') {
    return { ok: false, error: 'Please select a valid PDF file (.pdf).' };
  }
  if (file.size === 0) {
    return { ok: false, error: 'The selected PDF file is empty.' };
  }
  if (file.size > MAX_PDF_BYTES) {
    return { ok: false, error: 'PDF is too large. Maximum allowed size is 15 MB.' };
  }
  return { ok: true };
}

export function formatFileSize(bytes) {
  const b = Number(bytes) || 0;
  if (b < 1024) return `${b} B`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
  return `${(b / (1024 * 1024)).toFixed(2)} MB`;
}

export async function savePdfBlob(id, file) {
  const check = validatePdfFile(file);
  if (!check.ok) throw new Error(check.error);

  // Read magic bytes (%PDF-) to verify the file is genuinely a PDF
  const headerBuf = await file.slice(0, 5).arrayBuffer();
  const headerStr = new TextDecoder('ascii').decode(headerBuf);
  if (!headerStr.startsWith('%PDF-')) {
    throw new Error('This file does not appear to be a valid PDF document.');
  }

  const db = await openDb();
  const record = {
    id,
    name: file.name,
    type: 'application/pdf',
    size: file.size,
    blob: file,
    savedAt: Date.now()
  };

  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(record);
    tx.oncomplete = () => resolve({ id, name: record.name, size: record.size });
    tx.onerror = () => reject(tx.error || new Error('Could not save PDF file.'));
  });
}

export async function getPdfRecord(id) {
  if (!id) return null;
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const req = tx.objectStore(STORE_NAME).get(id);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error || new Error('Could not read PDF file.'));
  });
}

export async function getPdfBlobUrl(id) {
  const rec = await getPdfRecord(id);
  if (!rec || !rec.blob) return null;
  return {
    url: URL.createObjectURL(rec.blob),
    name: rec.name || 'document.pdf',
    size: rec.size || rec.blob.size || 0
  };
}

export async function deletePdfBlob(id) {
  if (!id) return;
  try {
    const db = await openDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch (_) {}
}
