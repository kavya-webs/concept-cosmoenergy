'use client';
import {useState,useEffect,useRef} from 'react';
import {useReducedMotion,useInView,AnimatePresence,motion} from 'motion/react';
import {Asset,Icon} from './ui';
import data from '@/content.json';
export function Reel(){
 const [index,setIndex]=useState(0),[paused,setPaused]=useState(false);const reduced=useReducedMotion();const ref=useRef<HTMLDivElement>(null);const visible=useInView(ref,{amount:.15});
 const go=(step:number)=>setIndex(i=>(i+step+data.reels.length)%data.reels.length);
 useEffect(()=>{if(paused||reduced||!visible)return;const timer=setInterval(()=>{if(!document.hidden)setIndex(i=>(i+1)%data.reels.length)},5000);return()=>clearInterval(timer)},[paused,reduced,visible,index]);
 return <div ref={ref} className={`reel ${paused||reduced||!visible?'is-paused':''}`} aria-roledescription="carousel" aria-label="Solar installation showcase" tabIndex={0} onKeyDown={e=>{if(e.key==='ArrowRight'){e.preventDefault();go(1)}if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}}}>{data.reels.map((r,i)=><article key={r[0]} className={`reel-slide ${i===index?'active':''}`} aria-hidden={i!==index}><Asset name={r[0]} alt={r[2]}/><div className="reel-caption"><time>{r[1]}</time><h3>{r[2]}</h3><p>{r[3]}</p></div></article>)}<div className="reel-progress">{data.reels.map((r,i)=><button key={`${i}-${index}`} className={`progress-dot ${i===index?'active':''}`} onClick={()=>setIndex(i)} aria-label={`Show slide ${i+1}`} aria-current={i===index}><span/></button>)}<button className="reel-pause" aria-label={paused?'Play slideshow':'Pause slideshow'} onClick={()=>setPaused(!paused)}>{paused?'▶':'Ⅱ'}</button></div><button className="reel-prev round" aria-label="Previous installation" onClick={()=>go(-1)}>‹</button><button className="reel-next round" aria-label="Next installation" onClick={()=>go(1)}>›</button></div>
}
export function Accordions({benefits=false}:{benefits?:boolean}){
 const [open,setOpen]=useState<number|null>(benefits?0:null);const reduced=useReducedMotion();const rows=benefits?data.benefits:data.faqs;
 return <div className={benefits?'benefits-list':'faq-list'}>{rows.map((row,i)=><div key={row[0]} className={benefits?'benefit':'faq-item'} data-open={open===i}><button className="accordion-trigger" aria-expanded={open===i} aria-controls={`${benefits?'benefit':'faq'}-${i}`} onClick={()=>setOpen(open===i?null:i)}>{benefits&&<Icon name={row[2]}/>}<span>{row[0]}</span><span className={benefits?'benefit-arrow':'plus'} aria-hidden="true">{benefits?'↗':'+'}</span></button><AnimatePresence initial={false}>{open===i&&<motion.div key="content" id={`${benefits?'benefit':'faq'}-${i}`} initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:reduced?0:.35,ease:[.22,1,.36,1]}} style={{overflow:'hidden'}}><p>{row[1]}</p></motion.div>}</AnimatePresence></div>)}</div>
}
