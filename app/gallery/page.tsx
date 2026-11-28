import type { Metadata } from 'next';
import GalleryGrid from '@/components/ui/GalleryGrid';
export const metadata:Metadata={title:'Gallery'};
export default function Gallery(){return <section className="inner-page"><span className="eyebrow">03 / THE GALLERY</span><h1>A glimpse of<br/><em>somewhere else.</em></h1><p className="inner-lead">A little look at the world of Nightfall.</p><GalleryGrid/><p className="placeholder-note">Illustrative images; replace with photographs of the property before launch.</p></section>}
