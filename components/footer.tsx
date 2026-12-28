import data from '@/content.json';
import {Asset,CTA,Heading,Icon} from './ui';
import Link from 'next/link';
export function Footer(){
 return <footer>
  <section className="closing">
   <Heading label="" title="Innovative solar energy solutions for sustainable living" description="Powering homes and businesses with clean, renewable solar solutions. Reduce your carbon footprint and energy costs today."/>
   <CTA/>
   <Asset name="footer-solar" alt="Solar panels in a green field beneath a blue sky" className="closing-image"/>
  </section>
  <div className="footer-grid wrap">
   <div>
    <Link href="/" className="brand" aria-label="Cosmo Solor home"><img src="/assets/cosmo-logo.svg" width="165" height="42" alt="Cosmo Solor"/></Link>
    <p>Clean renewable energy solutions to help homes and businesses reduce electricity costs.</p>
    <a className="whatsapp" href={`https://wa.me/${data.whatsapp}`} target="_blank" rel="noopener">WhatsApp ↗</a>
    <div className="socials" aria-label="Social accounts coming soon"><span title="X account coming soon">𝕏</span><span title="Facebook account coming soon">f</span><span title="Instagram account coming soon">◎</span></div>
   </div>
   <div>
    <h3>Quick Links:</h3>
    {[['hero','Home'],['about','About'],['solution','Solutions'],['projects','Projects']].map(([id,label])=><a key={id} href={`/#${id}`}>{label}</a>)}
    <Link href="/contact">Contact</Link>
   </div>
   <div>
    <h3>Contact Us:</h3>
    <a href={`mailto:${data.email}`}>✉ &nbsp;{data.email}</a>
    <a href={`tel:${data.phone}`}>↗ &nbsp;{data.phone}</a>
    <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(data.address)}`} target="_blank" rel="noopener">⌖ &nbsp;{data.address}</a>
    <p className="hours">{data.hours}</p>
   </div>
  </div>
  <div className="footer-bottom wrap">
   <div className="footer-meta">
    <div className="footer-meta-row">
     <p className="footer-copy">© 2026 {data.company}. All rights reserved.</p>
     <nav className="footer-legal" aria-label="Legal navigation">
      <Link href="/privacy">Privacy</Link>
      <Link href="/terms">Terms</Link>
     </nav>
     <span className="footer-region" aria-label="Operating location"><span className="footer-region-dot" aria-hidden="true"/>Dubai, UAE</span>
    </div>
    <p className="footer-credit">Developed and Designed by <a href="https://technaviatechnology.com" target="_blank" rel="noopener">Technavia Technology</a></p>
   </div>
   <div className="footer-badges" aria-label="Solar solutions overview">
    {[['sun','Residential'],['bolt','Commercial'],['chart','Monitoring'],['leaf','Clean Energy']].map(([iconName,label])=><span className="footer-badge" key={label}><span className="footer-badge-icon" aria-hidden="true"><Icon name={iconName}/></span><span>{label}</span></span>)}
   </div>
  </div>
 </footer>;
}
