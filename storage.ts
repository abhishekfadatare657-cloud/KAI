export type KaiKind = 'image' | 'gif' | 'video' | 'document'
export type KaiItem = {
  id: string; name: string; kind: KaiKind; mime: string; createdAt: number;
  blob: Blob; favourite: boolean; performerIds: string[]
}
export type Performer = { id: string; name: string; biography: string; portrait?: Blob; createdAt: number }
const DB_NAME = 'kai-local-library'
const DB_VERSION = 2
const MEDIA = 'media'
const PERFORMERS = 'performers'
const initialNames = [
'Angela White','Abella Danger','Lana Rhoades','Violet Myers','Riley Reid','Eva Elfie','Mia Malkova','Mia Khalifa','Sunny Leone','Brandi Love',
'Lisa Ann','Kendra Lust','Dani Daniels','Lexi Lore','Cory Chase','Natasha Nice','Jessica Sodi','Alina Angel','Martina Smeraldi','Serenity Cox',
'Coco Lovelock','Lily Phillips','Bonnie Blue','Rae Lil Black','Salome Gil','Blake Blossom','Savannah Bond','Lena Paul','Sasha Grey','Jenna Jameson',
'Tori Black','Asa Akira','Adriana Chechik','Alexis Texas','Gianna Michaels','Nicole Aniston','Elsa Jean','Kenzie Reeves','Jill Kassidy','Vanna Bardot',
'Jane Wilde','Alex Coal','Emily Willis','Eva Lovia','Riley Steele','August Ames','Ava Addams','Jessa Rhodes','Aubrey Kate','Ariana Marie'
]
function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)
    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(MEDIA)) db.createObjectStore(MEDIA, { keyPath: 'id' })
      if (!db.objectStoreNames.contains(PERFORMERS)) db.createObjectStore(PERFORMERS, { keyPath: 'id' })
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}
async function transact<T>(storeName: string, mode: IDBTransactionMode, work: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await openDb()
  try { return await new Promise<T>((resolve, reject) => {
    const tx = db.transaction(storeName, mode); const req = work(tx.objectStore(storeName))
    req.onsuccess = () => resolve(req.result); req.onerror = () => reject(req.error)
  }) } finally { db.close() }
}
export async function ensurePerformers(): Promise<Performer[]> {
  const existing = await getPerformers()
  if (existing.length) return existing
  const rows = initialNames.map((name, i) => ({ id: `kai-performer-${String(i + 1).padStart(2, '0')}`, name, biography: '', createdAt: Date.now() + i }))
  const db = await openDb()
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(PERFORMERS, 'readwrite'); const store = tx.objectStore(PERFORMERS)
    rows.forEach(row => store.put(row)); tx.oncomplete = () => resolve(); tx.onerror = () => reject(tx.error)
  })
  db.close(); return rows
}
export async function getPerformers(): Promise<Performer[]> {
  const rows = await transact<Performer[]>(PERFORMERS, 'readonly', s => s.getAll())
  return rows.sort((a,b) => a.name.localeCompare(b.name))
}
export async function savePerformerPortrait(id: string, portrait: Blob): Promise<void> {
  const db = await openDb()
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(PERFORMERS, 'readwrite'); const store = tx.objectStore(PERFORMERS); const req = store.get(id)
    req.onsuccess = () => { if (req.result) { req.result.portrait = portrait; store.put(req.result) } }
    tx.oncomplete = () => resolve(); tx.onerror = () => reject(tx.error)
  }); db.close()
}
export async function saveMedia(file: File): Promise<KaiItem> {
  const item: KaiItem = { id: crypto.randomUUID(), name: file.name,
    kind: file.type.startsWith('video/') ? 'video' : file.type === 'image/gif' ? 'gif' : file.type.startsWith('image/') ? 'image' : 'document',
    mime: file.type, createdAt: Date.now(), blob: file, favourite: false, performerIds: [] }
  await transact<IDBValidKey>(MEDIA, 'readwrite', s => s.put(item)); return item
}
export async function getMedia(): Promise<KaiItem[]> {
  const rows = await transact<KaiItem[]>(MEDIA, 'readonly', s => s.getAll())
  return rows.sort((a,b) => b.createdAt - a.createdAt).map(x => ({...x, performerIds: x.performerIds || []}))
}
export async function deleteMedia(id: string): Promise<void> { await transact<undefined>(MEDIA, 'readwrite', s => s.delete(id)) }
export async function toggleFavourite(id: string): Promise<void> {
  const db = await openDb()
  await new Promise<void>((resolve,reject) => { const tx=db.transaction(MEDIA,'readwrite'); const store=tx.objectStore(MEDIA); const req=store.get(id)
    req.onsuccess=()=>{if(req.result){req.result.favourite=!req.result.favourite;store.put(req.result)}}
    tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error)
  }); db.close()
}
export async function assignPerformers(mediaId: string, performerIds: string[]): Promise<void> {
  const db = await openDb()
  await new Promise<void>((resolve,reject) => { const tx=db.transaction(MEDIA,'readwrite'); const store=tx.objectStore(MEDIA); const req=store.get(mediaId)
    req.onsuccess=()=>{if(req.result){req.result.performerIds=[...new Set(performerIds)];store.put(req.result)}}
    tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error)
  }); db.close()
}
