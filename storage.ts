export type KaiItem = {
  id: string; name: string; kind: 'image' | 'gif' | 'video' | 'document';
  mime: string; createdAt: number; blob: Blob; favourite: boolean;
}
const DB_NAME = 'kai-local-library';
const STORE = 'media';
function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'id' });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
export async function saveMedia(file: File): Promise<KaiItem> {
  const item: KaiItem = {
    id: crypto.randomUUID(), name: file.name, kind: file.type.startsWith('video/') ? 'video' :
      file.type === 'image/gif' ? 'gif' : file.type.startsWith('image/') ? 'image' : 'document',
    mime: file.type, createdAt: Date.now(), blob: file, favourite: false
  };
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite');
    tx.objectStore(STORE).put(item);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
  return item;
}
export async function getMedia(): Promise<KaiItem[]> {
  const db = await openDb();
  const rows = await new Promise<KaiItem[]>((resolve, reject) => {
    const req = db.transaction(STORE).objectStore(STORE).getAll();
    req.onsuccess = () => resolve(req.result as KaiItem[]);
    req.onerror = () => reject(req.error);
  });
  db.close();
  return rows.sort((a,b) => b.createdAt - a.createdAt);
}
export async function deleteMedia(id: string): Promise<void> {
  const db = await openDb();
  await new Promise<void>((resolve,reject) => {
    const tx = db.transaction(STORE,'readwrite'); tx.objectStore(STORE).delete(id);
    tx.oncomplete=()=>resolve(); tx.onerror=()=>reject(tx.error);
  });
  db.close();
}
export async function toggleFavourite(id: string): Promise<void> {
  const db = await openDb();
  await new Promise<void>((resolve,reject) => {
    const tx = db.transaction(STORE,'readwrite'); const store=tx.objectStore(STORE);
    const req=store.get(id);
    req.onsuccess=()=>{ if(req.result){req.result.favourite=!req.result.favourite; store.put(req.result)} };
    tx.oncomplete=()=>resolve(); tx.onerror=()=>reject(tx.error);
  });
  db.close();
}