import type {MetadataRoute} from 'next';
import property from '@/data/property.json';
export default function sitemap():MetadataRoute.Sitemap{const base=process.env.NEXT_PUBLIC_SITE_URL;if(!base)return [];return ['', '/about','/stay','/gallery','/contact',...property.rooms.map(r=>`/stay/${r.slug}`)].map(p=>({url:`${base}${p}`,lastModified:new Date()}))}
