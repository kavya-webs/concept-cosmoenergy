'use client';
import {useEffect,useRef,useState} from 'react';
import {AnimatePresence,motion,useReducedMotion} from 'motion/react';
import data from '@/content.json';
import {Asset} from './ui';

function Review({review}:{review:string[]}){return <article className="review-card"><Asset name={review[2]} alt={`Reviewer profile: ${review[0]}`}/><div className="review-copy"><div className="stars" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“{review[1]}”</blockquote><p>{review[0]}</p></div></article>}

export function Testimonials(){
 const reduced=useReducedMotion();
 const stage=useRef<HTMLDivElement>(null),ring=useRef<HTMLDivElement>(null);
 const angle=useRef(0),velocity=useRef(0),hovering=useRef(false),dragging=useRef(false),visible=useRef(false);
 const pointer=useRef({x:0,y:0,lastX:0,time:0,mode:'pending'});
 const [paused,setPaused]=useState(false),[mobileIndex,setMobileIndex]=useState(0),[mobile,setMobile]=useState(false);
 const pausedRef=useRef(paused);pausedRef.current=paused;
 const paint=()=>{if(ring.current)ring.current.style.transform=`rotateY(${angle.current}deg)`;};
 const rotate=(degrees:number)=>{angle.current=(angle.current+degrees)%360;velocity.current=0;paint();};
 useEffect(()=>{const mq=matchMedia('(max-width:809px)');const update=()=>setMobile(mq.matches);update();mq.addEventListener('change',update);return()=>mq.removeEventListener('change',update)},[]);
 useEffect(()=>{
  const el=stage.current;if(!el)return;
  const observer=new IntersectionObserver(entries=>{visible.current=entries[0].isIntersecting},{threshold:.05});observer.observe(el);
  let raf=0,last=0;
  const frame=(now:number)=>{
   const dt=Math.min(now-(last||now),40);last=now;
   if(visible.current&&!document.hidden&&!mobile){
    if(!dragging.current&&Math.abs(velocity.current)>.15){angle.current+=velocity.current*dt/16;velocity.current*=Math.pow(.95,dt/16);}
    else if(!dragging.current&&!pausedRef.current&&!reduced){angle.current+=7.5*(hovering.current?.8:1)*dt/1000;}
    paint();
   }
   raf=requestAnimationFrame(frame);
  };
  raf=requestAnimationFrame(frame);
  const wheel=(e:WheelEvent)=>{if(mobile||e.ctrlKey)return;e.preventDefault();rotate(e.deltaY*.5+e.deltaX*.5)};
  el.addEventListener('wheel',wheel,{passive:false});
  return()=>{cancelAnimationFrame(raf);observer.disconnect();el.removeEventListener('wheel',wheel)};
 },[reduced,mobile]);
 useEffect(()=>{if(!mobile||paused||reduced)return;const timer=setInterval(()=>{if(visible.current&&!document.hidden&&!dragging.current)setMobileIndex(i=>(i+1)%data.testimonials.length)},5000);return()=>clearInterval(timer)},[mobile,paused,reduced]);
 const move=(step:number)=>{if(mobile)setMobileIndex(i=>(i+step+data.testimonials.length)%data.testimonials.length);else rotate(step*36)};
 return <div className="testimonials-interactive">
  <div ref={stage} className="carousel-stage wrap" tabIndex={0} role="region" aria-roledescription="carousel" aria-label="Customer reviews. Drag or use the arrow keys to rotate." data-lenis-prevent-wheel={!mobile?true:undefined}
   onPointerEnter={()=>{hovering.current=true}} onPointerLeave={()=>{hovering.current=false}}
   onKeyDown={e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}}}
   onPointerDown={e=>{if(e.button!==0)return;dragging.current=true;velocity.current=0;pointer.current={x:e.clientX,y:e.clientY,lastX:e.clientX,time:performance.now(),mode:'pending'};e.currentTarget.setPointerCapture(e.pointerId)}}
   onPointerMove={e=>{if(!dragging.current)return;const p=pointer.current,dx=e.clientX-p.x,dy=e.clientY-p.y;if(p.mode==='pending'&&Math.max(Math.abs(dx),Math.abs(dy))>8)p.mode=Math.abs(dx)>Math.abs(dy)?'drag':'scroll';if(p.mode!=='drag')return;const now=performance.now(),delta=-(e.clientX-p.lastX)*.5;if(!mobile){angle.current+=delta;velocity.current=velocity.current*.7+(delta/Math.max(now-p.time,1)*16)*.3;paint()}p.lastX=e.clientX;p.time=now}}
   onPointerUp={e=>{const p=pointer.current;if(mobile&&p.mode==='drag'&&Math.abs(e.clientX-p.x)>40)move(e.clientX<p.x?1:-1);dragging.current=false;if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId)}}
   onPointerCancel={()=>{dragging.current=false;velocity.current=0}}
  >
   <div className="carousel-perspective"><div className="carousel-ring" ref={ring}>{[...data.testimonials,...data.testimonials].map((review,i)=><div className="carousel-slot" key={i} style={{transform:`translate(-50%, -50%) rotateY(${-i*36}deg) translateZ(calc(-1 * var(--carousel-radius)))`}} aria-hidden={i>=data.testimonials.length}><Review review={review}/></div>)}</div></div>
   <div className="mobile-reviews"><AnimatePresence initial={false} mode="sync"><motion.div key={mobileIndex} className="mobile-review-slide" initial={{opacity:0,x:reduced?0:35}} animate={{opacity:1,x:0}} exit={{opacity:0,x:reduced?0:-35}} transition={{duration:reduced?0:.65,ease:[.22,1,.36,1]}}><Review review={data.testimonials[mobileIndex]}/></motion.div></AnimatePresence></div>
  </div>
  <div className="review-controls"><button className="round" aria-label="Previous review" onClick={()=>move(-1)}>‹</button><button className="round" aria-label={paused?'Play reviews':'Pause reviews'} onClick={()=>{velocity.current=0;setPaused(!paused)}}>{paused?'▶':'Ⅱ'}</button><button className="round" aria-label="Next review" onClick={()=>move(1)}>›</button></div>
 </div>
}
