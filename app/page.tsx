import HeroEnquiry from '@/components/home/HeroEnquiry';
import HomeExperience from '@/components/home/HomeExperience';
import Link from 'next/link';
import property from '@/data/property.json';
export default function Home() {return <>
  <section className="hero" style={{backgroundImage:`linear-gradient(90deg, rgba(7,13,10,.78) 0%, rgba(7,13,10,.36) 50%, rgba(7,13,10,.08) 100%), linear-gradient(0deg, #0b0f0e 0%, transparent 30%), url('${property.assets.hero}')`}}>
    <div className="hero-content"><div className="eyebrow"><span className="gold-dash"/> {property.locationLabel}</div><h1>Sleep Under<br/><em>Stories</em><span className="hero-period">.</span></h1><div className="hero-bottom"><p>Somewhere between the forest and the stars,<br/>find a place that feels like yours.</p><Link className="round-link" href="/stay" aria-label="Explore our stays">↗</Link></div><HeroEnquiry/></div>
    <div className="hero-side">A QUIETER KIND OF ESCAPE <span>—</span> 12° NORTH</div>
    <div className="hero-foot"><span><i/> SCROLL TO WANDER</span><span>COORG, INDIA &nbsp; / &nbsp; EST. 2016</span></div>
  </section>
  <section className="intro section-wrap"><div className="intro-label"><span className="eyebrow">01 / THE NIGHTFALL WAY</span><span className="intro-flower">✳</span></div><div className="intro-main"><h2>Come away.<br/><em>Come alive.</em></h2><div className="intro-copy"><p>{property.intro}</p><Link href="/about" className="text-link">DISCOVER OUR STORY <span>↗</span></Link></div></div></section>
  <div className="ticker" aria-hidden="true">FOREST AIR <span>✳</span> SLOW MORNINGS <span>✳</span> STORIES BY FIRELIGHT <span>✳</span> FOREST AIR</div>
  <section className="teaser section-wrap"><div className="teaser-image" style={{backgroundImage:`url('${property.assets.hero}')`}}><span className="image-tag">A PLACE TO PAUSE &nbsp; ↗</span></div><div className="teaser-copy"><span className="eyebrow">02 / FIND YOUR HIDEAWAY</span><h2>Room to<br/><em>just be.</em></h2><p>Wake up to the hush of the forest. Stay a little longer, breathe a little deeper, and make yourself at home.</p><Link className="outline-button" href="/stay">EXPLORE THE STAYS <span>↗</span></Link><div className="teaser-number">04 <small>WAYS TO STAY</small></div></div></section>
  <HomeExperience/>
</>}
