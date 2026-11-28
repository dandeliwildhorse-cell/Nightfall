import type { Metadata } from 'next';
import Link from 'next/link';
import property from '@/data/property.json';
export const metadata:Metadata={title:'Our Story'};
export default function About(){return <section className="inner-page"><span className="eyebrow">01 / OUR STORY</span><h1>A slower way<br/><em>to belong.</em></h1><p className="inner-lead">{property.intro}</p><div className="inner-photo" style={{backgroundImage:`url('${property.assets.hero}')`}}/><div className="inner-note"><span>THE NIGHTFALL WAY</span><p>Good days begin with space to breathe. Our story is still being gathered; more details will be added here as the site comes to life.</p><Link className="text-link" href="/stay">EXPLORE THE STAYS ↗</Link></div></section>}
