import { useEffect, useMemo, useRef, useState } from 'react'
import { Home, Users, Library, Search, Menu, Settings, Gamepad2, Clapperboard, BookOpen, Heart, Clock3, Download, HardDrive, Plus, X, Upload, Trash2, Star, ChevronRight, Shield, Sparkles } from 'lucide-react'
import { deleteMedia, getMedia, KaiItem, saveMedia, toggleFavourite } from './storage'

type Page = 'Home' | 'People' | 'Library' | 'Search' | 'COMIEX' | 'Games' | 'Video Player' | 'Settings'
const mainNav: {name: Page; icon: typeof Home}[] = [
  {name:'Home',icon:Home},{name:'People',icon:Users},{name:'Library',icon:Library},{name:'Search',icon:Search}
]
const extras: {name: Page; icon: typeof Home; desc:string}[] = [
  {name:'COMIEX',icon:BookOpen,desc:'Characters, comics and stories'},
  {name:'Games',icon:Gamepad2,desc:'Games, scores and achievements'},
  {name:'Video Player',icon:Clapperboard,desc:'Local video library and playback'},
  {name:'Settings',icon:Settings,desc:'App controls and preferences'}
]
function App(){
  const [page,setPage]=useState<Page>('Home')
  const [drawer,setDrawer]=useState(false)
  const [items,setItems]=useState<KaiItem[]>([])
  const [query,setQuery]=useState('')
  const [notice,setNotice]=useState('')
  const fileRef=useRef<HTMLInputElement>(null)
  const refresh=async()=>{try{setItems(await getMedia())}catch{setNotice('Local media storage is unavailable in this browser.')}}
  useEffect(()=>{refresh()},[])
  const visible=useMemo(()=>items.filter(x=>x.name.toLowerCase().includes(query.toLowerCase())),[items,query])
  async function importFiles(files: FileList|null){
    if(!files?.length)return;
    for(const file of Array.from(files)){try{await saveMedia(file)}catch{setNotice('Could not save '+file.name+'. Check available device storage and browser permissions.')}}
    await refresh(); setNotice(`${files.length} file(s) added to your KAI library.`)
  }
  async function remove(id:string){await deleteMedia(id);await refresh()}
  async function favourite(id:string){await toggleFavourite(id);await refresh()}
  const go=(p:Page)=>{setPage(p);setDrawer(false)}
  return <div className="app-shell">
    <header className="topbar">
      <button className="brand" onClick={()=>go('Home')} aria-label="KAI home"><span className="brand-mark">K</span><span><b>KAI</b><small>THE SAMURAI LIBRARY</small></span></button>
      <div className="top-actions"><span className="status-dot"/> <button className="icon-btn" onClick={()=>setDrawer(true)} aria-label="Open menu"><Menu/></button></div>
    </header>
    <main className="content">
      {page==='Home' && <HomePage items={items} onNavigate={go} onImport={()=>fileRef.current?.click()}/>}
      {page==='People' && <SectionPage title="People" subtitle="Your performer profiles and collections." icon={<Users/>} />}
      {page==='Library' && <LibraryPage items={visible} onImport={()=>fileRef.current?.click()} onDelete={remove} onFavourite={favourite}/>}
      {page==='Search' && <section><PageHeading title="Search" subtitle="Find media in your KAI library."/><div className="searchbox"><Search/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search your media…"/></div><MediaGrid items={visible} onDelete={remove} onFavourite={favourite}/></section>}
      {page==='COMIEX' && <SectionPage title="COMIEX" subtitle="Characters, comics, stories and series." icon={<BookOpen/>}/>}
      {page==='Games' && <SectionPage title="Games" subtitle="Your game space, scores and achievements." icon={<Gamepad2/>}/>}
      {page==='Video Player' && <VideoPage items={items.filter(x=>x.kind==='video')} onImport={()=>fileRef.current?.click()}/>}
      {page==='Settings' && <SettingsPage/>}
    </main>
    <nav className="bottom-nav">{mainNav.map(n=><button key={n.name} className={page===n.name?'active':''} onClick={()=>go(n.name)}><n.icon/><span>{n.name}</span></button>)}<button onClick={()=>setDrawer(true)}><Menu/><span>More</span></button></nav>
    {drawer&&<div className="scrim" onClick={()=>setDrawer(false)}><aside className="drawer" onClick={e=>e.stopPropagation()}><div className="drawer-head"><div className="brand-mark">K</div><div><b>KAI</b><small>IMPERIAL MENU</small></div><button className="icon-btn close" onClick={()=>setDrawer(false)}><X/></button></div><div className="drawer-label">EXPLORE</div>{extras.map(n=><button className="drawer-link" key={n.name} onClick={()=>go(n.name)}><n.icon/><span><b>{n.name}</b><small>{n.desc}</small></span><ChevronRight/></button>)}<div className="drawer-label">SHORTCUTS</div>{[{label:'Favourites',icon:Heart},{label:'Recently Viewed',icon:Clock3},{label:'Downloads',icon:Download},{label:'Storage Management',icon:HardDrive}].map(x=><div className="drawer-shortcut" key={x.label}><x.icon/><span>{x.label}</span></div>)}<p className="drawer-foot">KAI • SAMURAI LUXURY</p></aside></div>}
    <input ref={fileRef} className="hidden" type="file" multiple accept="image/*,video/*,.pdf,.txt" onChange={e=>importFiles(e.target.files)}/>
    {notice&&<button className="toast" onClick={()=>setNotice('')}>{notice} <X size={14}/></button>}
  </div>
}
function PageHeading({title,subtitle}:{title:string;subtitle:string}){return <div className="page-heading"><span className="eyebrow">KAI COLLECTION</span><h1>{title}</h1><p>{subtitle}</p></div>}
function HomePage({items,onNavigate,onImport}:{items:KaiItem[];onNavigate:(p:Page)=>void;onImport:()=>void}){
  return <><section className="hero"><div className="hero-glow"/><div className="hero-content"><span className="eyebrow gold">THE WAY OF THE WARRIOR</span><h1>Welcome to<br/><em>KAI</em></h1><p>Your personal world of collections, stories and media.</p><button className="gold-btn" onClick={()=>onNavigate('Library')}>Enter your library <ChevronRight size={17}/></button></div><div className="moon"/><div className="torii"><i/><i/><i/></div><div className="hero-caption">静寂 • DISCIPLINE • LEGACY</div></section>
    <div className="section-title"><div><span className="eyebrow">YOUR SPACE</span><h2>Quick Access</h2></div><Sparkles className="gold-icon"/></div>
    <div className="quick-grid">{[{name:'People',icon:Users,color:'crimson'},{name:'Library',icon:Library,color:'jade'},{name:'COMIEX',icon:BookOpen,color:'sapphire'},{name:'Games',icon:Gamepad2,color:'amethyst'},{name:'Video Player',icon:Clapperboard,color:'bronze'},{name:'Settings',icon:Settings,color:'teal'}].map(x=><button key={x.name} className={`quick-card ${x.color}`} onClick={()=>onNavigate(x.name as Page)}><x.icon/><span>{x.name}</span><ChevronRight size={15}/></button>)}</div>
    <div className="section-title"><div><span className="eyebrow">YOUR COLLECTION</span><h2>Recently Added</h2></div><button className="text-btn" onClick={()=>onNavigate('Library')}>View all</button></div>
    {items.length?<MediaGrid items={items.slice(0,4)} onDelete={()=>{}} onFavourite={()=>{}}/>:<div className="empty-card"><div className="empty-icon"><Library/></div><b>Your library awaits</b><p>Import your first image, GIF or video.</p><button className="outline-btn" onClick={onImport}><Plus size={16}/> Add media</button></div>}
    <div className="feature-strip"><div><span className="eyebrow">COMING INTO FOCUS</span><h2>Your world.<br/>Your collection.</h2><p>Build a personal library, one piece at a time.</p></div><div className="seal">KAI<span>道</span></div></div>
  </>
}
function SectionPage({title,subtitle,icon}:{title:string;subtitle:string;icon:React.ReactNode}){return <section><PageHeading title={title} subtitle={subtitle}/><div className="empty-card large"><div className="empty-icon">{icon}</div><b>Section foundation created</b><p>This section is reserved in the KAI project structure. Its full feature workflows still need implementation.</p><span className="coming">IMPLEMENTATION PENDING</span></div></section>}
function LibraryPage({items,onImport,onDelete,onFavourite}:{items:KaiItem[];onImport:()=>void;onDelete:(id:string)=>void;onFavourite:(id:string)=>void}){return <section><PageHeading title="Library" subtitle="Your imported media, stored locally on this device."/><button className="gold-btn import-btn" onClick={onImport}><Upload size={17}/> Import media</button><div className="filter-row"><span>{items.length} items</span><span>Stored on this device</span></div><MediaGrid items={items} onDelete={onDelete} onFavourite={onFavourite}/></section>}
function MediaGrid({items,onDelete,onFavourite}:{items:KaiItem[];onDelete:(id:string)=>void;onFavourite:(id:string)=>void}){if(!items.length)return <div className="empty-card"><b>No matching media</b><p>Try another search or import files.</p></div>;return <div className="media-grid">{items.map(item=><article className="media-card" key={item.id}><MediaThumb item={item}/><div className="media-meta"><b title={item.name}>{item.name}</b><small>{item.kind.toUpperCase()} • {new Date(item.createdAt).toLocaleDateString()}</small><div className="media-actions"><button onClick={()=>onFavourite(item.id)} aria-label="Toggle favourite"><Heart size={15}/></button><button onClick={()=>onDelete(item.id)} aria-label="Delete media"><Trash2 size={15}/></button></div></div></article>)}</div>}
function MediaThumb({item}:{item:KaiItem}){const [url,setUrl]=useState('');useEffect(()=>{const u=URL.createObjectURL(item.blob);setUrl(u);return()=>URL.revokeObjectURL(u)},[item]);return <div className="media-thumb">{url&&item.kind==='video'?<video src={url}/>:url&&item.kind!=='document'?<img src={url} alt={item.name}/>:<div className="file-symbol"><Library/></div>}</div>}
function VideoPage({items,onImport}:{items:KaiItem[];onImport:()=>void}){return <section><PageHeading title="Video Player" subtitle="Your locally imported video collection."/><button className="gold-btn import-btn" onClick={onImport}><Upload size={17}/> Import video</button><div className="video-list">{items.map(i=><div className="video-row" key={i.id}><Clapperboard/><span>{i.name}</span><small>LOCAL</small></div>)}</div>{!items.length&&<div className="empty-card"><b>No videos yet</b><p>Import videos to begin building your collection.</p></div>}</section>}
function SettingsPage(){return <section><PageHeading title="Settings" subtitle="Configure your KAI experience."/><div className="settings-list">{[{icon:Shield,title:'App Lock',desc:'PIN lock design — secure authentication not yet implemented'},{icon:Sparkles,title:'Appearance',desc:'Samurai Luxury theme'},{icon:HardDrive,title:'Storage',desc:'Browser-managed local storage'},{icon:Download,title:'Backup & Restore',desc:'Backup workflow not yet implemented'}].map(x=><div className="setting-row" key={x.title}><x.icon/><span><b>{x.title}</b><small>{x.desc}</small></span><ChevronRight/></div>)}</div></section>}
export default App
