'use client';
import Link from 'next/link';
import { useState } from 'react';
import property from '@/data/property.json';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="nav-wrap"><nav className="nav" aria-label="Main navigation">
    <Link href="/" className="brand" onClick={() => setOpen(false)} aria-label="Nightfall Lodge home"><span className="brand-mark"><span>✳</span></span><span className="brand-text">NIGHTFALL <small>LODGE &amp; HOMESTAY</small></span></Link>
    <div className="nav-links">{property.navigation.slice(0,3).map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}</div>
    <div className="nav-right"><Link href="/contact" className="nav-book">PLAN YOUR STAY <span>↗</span></Link><button className="menu-button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}><span>{open ? 'CLOSE' : 'MENU'}</span><i>{open ? '×' : '☰'}</i></button></div>
  </nav>{open && <div className="mobile-menu" id="mobile-menu">{property.navigation.map((item, i) => <Link onClick={() => setOpen(false)} href={item.href} key={item.href}><small>0{i+1}</small>{item.label}<span>↗</span></Link>)}</div>}</header>
}
