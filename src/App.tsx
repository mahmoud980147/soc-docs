import {createContext,useContext,useEffect,useMemo,useState} from 'react'
import {HashRouter,Routes,Route,NavLink,Navigate,useParams,Link} from 'react-router-dom'
import mermaid from 'mermaid'
import {pages,ST,META} from './content'

const Ctx=createContext<any>(null)
const useLS=(k:string,d:any)=>{const [v,s]=useState(()=>{try{return JSON.parse(localStorage.getItem(k)||'')}catch{return d}});useEffect(()=>{localStorage.setItem(k,JSON.stringify(v))},[k,v]);return [v,s] as const}
const slug=(s:string)=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-')

function Badge({id}:any){const {st,setSt}=useContext(Ctx);const v=st[id]||ST[0];const i=ST.indexOf(v)
 return <button className={'badge s'+i} title="Click to change status" onClick={()=>setSt({...st,[id]:ST[(i+1)%ST.length]})}>{v}</button>}

function Mer({code}:any){const {theme}=useContext(Ctx);const [svg,setSvg]=useState('');const [z,setZ]=useState(1)
 useEffect(()=>{mermaid.initialize({startOnLoad:false,theme:theme==='dark'?'dark':'default'})
  mermaid.render('m'+Math.random().toString(36).slice(2),code).then((r:any)=>setSvg(r.svg)).catch(()=>setSvg('<p>Diagram error</p>'))},[code,theme])
 return <div className="mer"><div className="zb"><button className="btn" onClick={()=>setZ(z+.25)}>＋</button><button className="btn" onClick={()=>setZ(Math.max(.4,z-.25))}>－</button><button className="btn" onClick={()=>setZ(1)}>Reset</button></div>
 <div className="mv"><div style={{transform:`scale(${z})`,transformOrigin:'top left',width:'fit-content'}} dangerouslySetInnerHTML={{__html:svg}}/></div></div>}

function Cell({v,m}:any){if(!m)return <>{v}</>
 if(v==='A')return <span className="badge sA">Available</span>
 if(v==='P')return <span className="badge sP">Partial</span>
 if(v==='N')return <span className="badge sN">Not verified</span>
 return <>{v}</>}

function Blk({b}:any){const {theme}=useContext(Ctx)
 switch(b.t){
 case 'p':return <p>{b.x}</p>
 case 'ul':return <ul>{b.x.map((i:string)=><li key={i}>{i}</li>)}</ul>
 case 'note':return <div className="note">{b.x}</div>
 case 'ph':return <div className="ph">🖼️ {b.x} (placeholder — replace with real image in /public)</div>
 case 'cards':return <div className="grid">{b.x.map((c:any)=><div className="card" key={c[0]}><h4>{c[0]}</h4><p>{c[1]}</p>{b.s&&<Badge id={c[0]}/>}</div>)}</div>
 case 'steps':return <div>{b.x.map((s:any,i:number)=><div className="step" key={i}><span>{i+1}</span><div><b>{s[0]}</b><div>{s[1]}</div>{s[2]&&<small>{s[2]}</small>}</div></div>)}</div>
 case 'table':return <div className="tw"><table><thead><tr>{b.h.map((h:string)=><th key={h}>{h}</th>)}</tr></thead><tbody>{b.r.map((r:any)=><tr key={r[0]}>{r.map((c:string,i:number)=><td key={i}>{c==='S'?<Badge id={'t'+r[0]}/>:/^https?:/.test(c)?<a href={c} target="_blank" rel="noreferrer">link</a>:<Cell v={c} m={b.m}/>}</td>)}</tr>)}</tbody></table></div>
 case 'code':return <pre><button className="btn" onClick={()=>navigator.clipboard?.writeText(b.x)}>Copy</button>{b.x}</pre>
 case 'mermaid':return <Mer code={b.x}/>
 case 'links':return <ul>{b.x.map((l:any)=><li key={l[1]}><a href={l[1]} target="_blank" rel="noreferrer">{l[0]}</a></li>)}</ul>
 case 'hero':return <div className="hero"><h1>Bridging Traditional SOC Operations with AI-Powered Security Intelligence.</h1><p>An intelligent security operations framework designed to improve alert triage, threat prioritization, and incident response through AI-assisted analysis and controlled automation.</p><Link className="btn pri" to="/architecture">Explore architecture →</Link></div>
 }return null}

function Body({blocks}:any){const g:any[]=[];let cur:any={h:'',b:[]}
 blocks.forEach((b:any)=>{if(b.t==='h'){if(cur.h||cur.b.length)g.push(cur);cur={h:b.x,b:[]}}else cur.b.push(b)});g.push(cur)
 return <>{g.map((s,k)=>s.h?<details open key={k} id={slug(s.h)}><summary>{s.h}</summary>{s.b.map((b:any,i:number)=><Blk b={b} key={i}/>)}</details>:<div key={k}>{s.b.map((b:any,i:number)=><Blk b={b} key={i}/>)}</div>)}</>}

function Page(){const {id}=useParams();const i=pages.findIndex(p=>p.id===id);if(i<0)return <Navigate to="/overview"/>
 const p=pages[i];const hs=p.blocks.filter((b:any)=>b.t==='h')
 useEffect(()=>{window.scrollTo(0,0)},[id])
 const go=(h:string)=>{const e=document.getElementById(slug(h)) as any;if(e){e.open=true;e.scrollIntoView({behavior:'smooth'})}}
 return <main key={id}><div className="bc">Docs / {p.title}</div><h1>{p.title}</h1>
 {hs.length>1&&<div className="toc">{hs.map((h:any)=><button key={h.x} onClick={()=>go(h.x)}>{h.x}</button>)}</div>}
 <Body blocks={p.blocks}/>
 <div className="pn">{i>0?<Link className="btn" to={'/'+pages[i-1].id}>← {pages[i-1].title}</Link>:<span/>}{i<pages.length-1&&<Link className="btn" to={'/'+pages[i+1].id}>{pages[i+1].title} →</Link>}</div></main>}

function Search(){const [q,setQ]=useState('')
 const idx=useMemo(()=>pages.map(p=>({p,t:(p.title+' '+JSON.stringify(p.blocks)).toLowerCase()})),[])
 const r=q.length>1?idx.filter(x=>x.t.includes(q.toLowerCase())):[]
 return <div className="srch"><input aria-label="Search docs" placeholder="Search docs…" value={q} onChange={e=>setQ(e.target.value)}/>
 {q.length>1&&<div className="res">{r.length?r.map(x=><Link key={x.p.id} to={'/'+x.p.id} onClick={()=>setQ('')}>{x.p.title}</Link>):<i>No results</i>}</div>}</div>}

function Present({exit}:any){const slides:any[]=[{t:'title'},...pages,{t:'end'}];const [i,setI]=useState(0)
 useEffect(()=>{document.documentElement.requestFullscreen?.().catch(()=>{})
  const k=(e:KeyboardEvent)=>{if(e.key==='ArrowRight'||e.key===' ')setI(x=>Math.min(x+1,slides.length-1));if(e.key==='ArrowLeft')setI(x=>Math.max(x-1,0));if(e.key==='Escape')exit()}
  window.addEventListener('keydown',k);return()=>{window.removeEventListener('keydown',k);if(document.fullscreenElement)document.exitFullscreen()}},[])
 const s=slides[i]
 return <div className="pres"><div className="bar"><b>{META.title}</b><div className="prog"><div style={{width:(i+1)/slides.length*100+'%'}}/></div><span>{i+1}/{slides.length}</span><button className="btn" onClick={()=>setI(Math.max(i-1,0))}>← Prev</button><button className="btn" onClick={()=>setI(Math.min(i+1,slides.length-1))}>Next →</button><button className="btn" onClick={exit}>Exit ✕</button></div>
 <div className="body">{s.t==='title'?<div className="center"><div><h1>{META.title}</h1><p>{META.subtitle}</p></div></div>:s.t==='end'?<div className="center"><div><h1>Thank You</h1><p>Questions &amp; Discussion</p></div></div>:<><h1>{s.title}</h1><Body blocks={s.blocks}/></>}</div></div>}

export default function App(){const [st,setSt]=useLS('status',{});const [theme,setTheme]=useLS('theme','dark');const [pres,setPres]=useState(false);const [open,setOpen]=useState(false)
 useEffect(()=>{document.documentElement.dataset.theme=theme},[theme])
 return <Ctx.Provider value={{st,setSt,theme}}><HashRouter>
 {pres?<Present exit={()=>setPres(false)}/>:<>
 <header className="top"><button className="btn menu" onClick={()=>setOpen(!open)} aria-label="Menu">☰</button><span className="logo">🛡️ SOC<b>·AI</b></span><span className="ttl">{META.title}</span><Search/>
 <button className="btn pri" onClick={()=>setPres(true)}>▶ Presentation</button><a className="btn" href={META.repo} target="_blank" rel="noreferrer">GitHub</a><button className="btn" onClick={()=>setTheme(theme==='dark'?'light':'dark')}>{theme==='dark'?'☀':'🌙'}</button><span className="ver">{META.version}</span></header>
 <div className="lay"><nav className={'side'+(open?' open':'')} onClick={()=>setOpen(false)}>{pages.map((p,i)=><NavLink key={p.id} to={'/'+p.id}>{i+1}. {p.title}</NavLink>)}</nav>
 <Routes><Route path="/" element={<Navigate to="/overview"/>}/><Route path="/:id" element={<Page/>}/></Routes></div></>}
 </HashRouter></Ctx.Provider>}
