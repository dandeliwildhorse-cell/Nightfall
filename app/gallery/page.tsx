import type { Metadata } from 'next';
import property from '@/data/property.json';
export const metadata:Metadata={title:'Gallery'};
export default function Gallery(){return <section className="inner-page"><span className="eyebrow">03 / THE GALLERY</span><h1>A glimpse of<br/><em>somewhere else.</em></h1><p className="inner-lead">A little look at the world of Nightfall.</p><div className="inner-photo" style={{backgroundImage:`url('${property.assets.hero}')`}}/><p className="placeholder-note">Illustrative image. Real property photographs can be added to the gallery in a later build step.</p></section>}
