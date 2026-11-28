'use client';
import {useEffect,useState} from 'react';
export default function useIsDesktop(){const [yes,setYes]=useState(false);useEffect(()=>{const m=matchMedia('(min-width: 1024px) and (pointer: fine)');const update=()=>setYes(m.matches);update();m.addEventListener('change',update);return()=>m.removeEventListener('change',update)},[]);return yes}
