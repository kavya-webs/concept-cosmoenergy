'use client';
import {useEffect} from 'react';
import {usePathname} from 'next/navigation';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

export function SmoothScroll({children}:{children:React.ReactNode}) {
 const pathname=usePathname();
 useEffect(()=>{
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  let lenis:Lenis|undefined;
  const setup=()=>{
   lenis?.destroy(); lenis=undefined;
   if(media.matches)return;
   // Wheel interpolation only: native touch, keyboard and scrollbar behavior stay intact.
   lenis=new Lenis({autoRaf:true,lerp:0.085,smoothWheel:true,syncTouch:false,wheelMultiplier:0.9,anchors:{offset:-95,duration:1.2}});
  };
  setup();media.addEventListener('change',setup);
  return ()=>{lenis?.destroy();media.removeEventListener('change',setup);};
 },[pathname]);
 return <>{children}</>;
}
