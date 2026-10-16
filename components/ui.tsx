import Link from 'next/link';
import manifest from '@/assets/manifest.json';
import {Reveal,Words} from './motion';
export function Asset({name,alt='',className='',priority=false}:{name:string;alt?:string;className?:string;priority?:boolean}){const a=manifest.find(a=>a.name===name)!;return <img src={`/${a.file}`} alt={alt} width={a.width} height={a.height} className={className} loading={priority?'eager':'lazy'} fetchPriority={priority?'high':undefined} decoding="async"/>;}
export function CTA({children='Get Consultation',href='/contact'}:{children?:React.ReactNode;href?:string}){return <Link className="cta" href={href}>{children}<span aria-hidden="true">➜</span></Link>}
export function Heading({label,title,description,note}:{label:string;title:string;description?:string;note?:string}){return <div className="section-heading"><Reveal><p className="eyebrow">/ {label}</p></Reveal><Words text={title}/>{description&&<Reveal delay={.2}><p>{description}</p></Reveal>}{note&&<small className="sample-note">{note}</small>}</div>}
export function Icon({name}:{name:string}){
 const paths:Record<string,React.ReactNode>={sun:<><circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2 2m11.6 11.6l2 2M4.2 19.8l2-2M17.8 6.2l2-2"/></>,money:<><path d="M2 5q5 3 10 0t10 0v14q-5-3-10 0T2 19Z"/><circle cx="12" cy="12" r="3"/><path d="M5 10v4m14-4v4"/></>,chart:<><rect x="3" y="3" width="18" height="15" rx="2"/><path d="M8 13V9m4 4V6m4 7v-3M9 18l-2 4m8-4 2 4"/></>,tool:<path d="m14 6 4 4 4-4a7 7 0 0 1-9 9l-7 7-4-4 7-7a7 7 0 0 1 9-9Z"/>,leaf:<path d="M20 3C5 2 1 12 7 18s15 0 13-15ZM5 21 16 8"/>,bolt:<path d="m14 2-10 12h7l-1 8L21 9h-8Z"/>,shield:<><path d="M12 2 3 6v6q0 7 9 10 9-3 9-10V6Z"/><path d="m7 12 3 3 7-7"/></>};
 return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]||paths.sun}</svg>;
}
