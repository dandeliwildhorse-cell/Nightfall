import type { Metadata } from 'next';
import { Fraunces, Manrope } from 'next/font/google';
import Navbar from '@/components/core/Navbar';
import Footer from '@/components/core/Footer';
import '@/styles/globals.css';
const fraunces = Fraunces({ subsets:['latin'], display:'swap', variable:'--font-fraunces' });
const manrope = Manrope({ subsets:['latin'], display:'swap', variable:'--font-manrope' });
export const metadata: Metadata = {title:{default:'Nightfall Lodge | Sleep Under Stories',template:'%s | Nightfall Lodge'},description:'A boutique forest homestay for slow mornings and firelit evenings in Coorg, Karnataka.'};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body id="top" className={`${fraunces.variable} ${manrope.variable}`}><a href="#main" className="skip-link">Skip to content</a><Navbar/><main id="main">{children}</main><Footer/></body></html>}
