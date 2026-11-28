import property from '@/data/property.json';
export function whatsappUrl(message:string){return property.contact.whatsapp ? `https://wa.me/${property.contact.whatsapp.replace(/\D/g,'')}?text=${encodeURIComponent(message)}` : null;}
export function phoneUrl(){return property.contact.phone ? `tel:${property.contact.phone.replace(/[^+\d]/g,'')}` : null;}
