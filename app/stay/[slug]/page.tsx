import { notFound } from 'next/navigation';
import Link from 'next/link';
import property from '@/data/property.json';
export function generateStaticParams(){return property.rooms.map(room=>({slug:room.slug}));}
export function generateMetadata({params}:{params:{slug:string}}){const room=property.rooms.find(r=>r.slug===params.slug);return {title:room?.name||'Stay'};}
export default function Room({params}:{params:{slug:string}}){const room=property.rooms.find(r=>r.slug===params.slug);if(!room)notFound();return <section className="inner-page"><Link className="text-link" href="/stay">← ALL STAYS</Link><div className="room-heading"><span className="eyebrow">YOUR FOREST HIDEAWAY</span><h1>{room.name}<em>.</em></h1><p className="inner-lead">{room.description}</p></div><div className="inner-photo" style={{backgroundImage:`url('${room.image}')`}}/><div className="inner-note"><span>THE DETAILS</span><p>Up to {room.guests} guests · {room.bedType}<br/>{room.amenities.join(' · ')}</p><Link className="outline-button" href="/contact">ENQUIRE ABOUT THIS STAY ↗</Link><p className="placeholder-note">Room details and imagery are illustrative and need confirmation.</p></div></section>}
