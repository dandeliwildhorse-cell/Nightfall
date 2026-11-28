import type { Metadata } from 'next';import RoomList from '@/components/ui/RoomList';
export const metadata:Metadata={title:'The Stays'};
export default function Stay(){return <section className="inner-page"><span className="eyebrow">02 / THE STAYS</span><h1>Find your<br/><em>kind of quiet.</em></h1><p className="inner-lead">Four imagined hideaways, each with its own way of bringing you closer to nature.</p><RoomList/><p className="placeholder-note">Stay details and imagery are illustrative placeholders, pending confirmation.</p></section>}
