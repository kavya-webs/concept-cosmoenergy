'use client';
import {useState,useEffect} from 'react';
import {usePathname} from 'next/navigation';
import Link from 'next/link';

function BrandLogo(){return <span className="brand-mark" aria-hidden="true"><span className="brand-icon"><svg viewBox="0 0 24 24"><path d="M24 24H12L0 12h12ZM24 12H12L0 0h12Z"/></svg></span><svg className="brand-wordmark" viewBox="0 0 145 36" role="presentation"><g className="brand-main"><path d="M21 3H8C4 3 2 6 2 10.5S4 18 8 18h13"/><path d="M31 3h11c4 0 6 3 6 7.5S46 18 42 18H31c-4 0-6-3-6-7.5S27 3 31 3Z"/><path d="M73 3H57c-3 0-5 2-5 4.5s2 3 5 3h11c3 0 5 2 5 4s-2 3.5-5 3.5H52"/><path d="M78 18V3l11 10L100 3v15"/><path d="M111 3h11c4 0 6 3 6 7.5s-2 7.5-6 7.5h-11c-4 0-6-3-6-7.5S107 3 111 3Z"/></g><text x="2" y="34">SOLOR</text></svg></span>}

export function Header(){
 const [open,setOpen]=useState(false),[scrolled,setScrolled]=useState(false);const pathname=usePathname();
 useEffect(()=>{const scroll=()=>setScrolled(window.scrollY>30);scroll();window.addEventListener('scroll',scroll,{passive:true});return()=>window.removeEventListener('scroll',scroll);},[]);
 useEffect(()=>{const close=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false)};document.addEventListener('keydown',close);return()=>document.removeEventListener('keydown',close)},[]);
 return <header className={`header ${scrolled||pathname!=='/'?'scrolled':''} ${open?'menu-open':''}`}><Link href="/" className="brand" aria-label="Cosmo Solor home"><BrandLogo/></Link><nav id="main-nav" aria-label="Main navigation">{[['hero','Home'],['about','About'],['solution','Solution'],['projects','Projects'],['faqs','FAQ']].map(([id,label])=><a href={`/#${id}`} key={id} onClick={()=>setOpen(false)}>{label}</a>)}</nav><div className="header-cta"><Link className="cta" href="/contact">Get Consultation<span aria-hidden="true">➜</span></Link></div><button className="menu-toggle" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls="main-nav" onClick={()=>setOpen(!open)}><span/><span/></button></header>;
}
