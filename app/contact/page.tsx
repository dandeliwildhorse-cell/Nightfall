import type { Metadata } from 'next';
import property from '@/data/property.json';
export const metadata:Metadata={title:'Contact'};
export default function Contact(){return <section className="inner-page contact-page"><span className="eyebrow">04 / GET IN TOUCH</span><h1>Let the story<br/><em>begin.</em></h1><p className="inner-lead">Dreaming of a few days away? We look forward to helping you find your way to Nightfall.</p><div className="contact-grid"><div><span className="eyebrow">FIND US</span><h2>{property.contact.address}</h2></div><div><span className="eyebrow">SAY HELLO</span><p>Contact details and the enquiry form will be added once the lodge’s information is confirmed.</p></div></div></section>}
