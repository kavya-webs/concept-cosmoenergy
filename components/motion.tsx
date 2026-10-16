'use client';
import {motion,useReducedMotion,useInView,animate} from 'motion/react';
import {useRef,useEffect} from 'react';
export function Reveal({children,delay=0,className='',distance=100}:{children:React.ReactNode;delay?:number;className?:string;distance?:number}){
 const reduced=useReducedMotion();
 return <motion.div className={className} initial={{opacity:0,y:reduced?0:distance}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.05}} transition={reduced?{duration:0}:{type:'spring',stiffness:250,damping:80,mass:1,delay}}>{children}</motion.div>;
}
export function Words({text,as='h2'}:{text:string;as?:'h1'|'h2'}){
 const reduced=useReducedMotion();const Tag=as==='h1'?motion.h1:motion.h2;
 return <Tag initial="hidden" whileInView="visible" viewport={{once:true,amount:.4}} aria-label={text}>{text.split(' ').map((word,i)=><motion.span key={i} className="motion-word" aria-hidden="true" variants={{hidden:{opacity:0,filter:reduced?'blur(0px)':'blur(8px)',y:reduced?0:20},visible:{opacity:1,filter:'blur(0px)',y:0}}} transition={{duration:reduced?0:.7,delay:reduced?0:i*.035,ease:[.22,1,.36,1]}}>{word}{' '}</motion.span>)}</Tag>;
}
export function Count({value}:{value:number}){
 const ref=useRef<HTMLSpanElement>(null);const visible=useInView(ref,{once:true});const reduced=useReducedMotion();
 useEffect(()=>{if(!visible||reduced||!ref.current)return;const control=animate(0,value,{duration:1.6,ease:[.22,1,.36,1],onUpdate:val=>{if(ref.current)ref.current.textContent=Math.round(val).toLocaleString('en-US')}});return()=>control.stop()},[visible,value,reduced]);
 return <span ref={ref}>{value.toLocaleString('en-US')}</span>;
}

