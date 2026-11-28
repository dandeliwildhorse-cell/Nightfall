import type { Metadata } from 'next';
import { Fraunces, Manrope } from 'next/font/google';
import Navbar from '@/components/core/Navbar';
import Footer from '@/components/core/Footer';
import Experience from '@/components/core/Experience';
import '@/styles/globals.css';
const fraunces = Fraunces({ subsets:['latin'], display:'swap', variable:'--font-fraunces' });
const manrope = Manrope({ subsets:['latin'], display:'swap', variable:'--font-manrope' });
export const metadata: Metadata = {title:{default:'Nightfall Lodge | Sleep Under Stories',template:'%s | Nightfall Lodge'},description:'A boutique forest homestay for slow mornings and firelit evenings in Coorg, Karnataka.',openGraph:{title:'Nightfall Lodge | Sleep Under Stories',description:'A boutique forest homestay in Coorg, Karnataka.',type:'website',images:['/media/hero.png']},twitter:{card:'summary_large_image',title:'Nightfall Lodge | Sleep Under Stories',description:'A boutique forest homestay in Coorg, Karnataka.',images:['/media/hero.png']}};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body id="top" className={`${fraunces.variable} ${manrope.variable}`}><a href="#main" className="skip-link">Skip to content</a><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'LodgingBusiness',name:'Nightfall Lodge',description:'A boutique forest homestay in Coorg, Karnataka.',address:{'@type':'PostalAddress',addressRegion:'Karnataka',addressCountry:'IN'}}).replace(/</g,'\\u003c')}}/><Experience><Navbar/><main id="main">{children}</main><Footer/></Experience></body></html>}
