'use client';

import {useEffect} from 'react';
import {usePathname} from 'next/navigation';

export default function ScrollReset(){
  const pathname=usePathname();
  useEffect(()=>{
    if(window.location.hash)return;
    const toTop=()=>window.scrollTo({top:0,left:0,behavior:'instant'});
    toTop();
    const frame=window.requestAnimationFrame(toTop);
    const timer=window.setTimeout(toTop,120);
    return ()=>{window.cancelAnimationFrame(frame);window.clearTimeout(timer);};
  },[pathname]);
  return null;
}
