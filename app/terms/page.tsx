import data from '@/content.json';
import {Reveal,Words} from '@/components/motion';
import Link from 'next/link';

export const metadata={title:'Terms of Service'};

export default function Terms(){
 return <main id="main" className="contact-page">
  <section className="wrap legal-section">
   <Reveal><p className="eyebrow">/ Legal</p></Reveal>
   <Words as="h1" text="Terms of Service"/>
   <Reveal delay={.15}><p className="legal-lead">General terms governing the use of the {data.company} website and solar consultation requests.</p></Reveal>
   <div className="legal-card">
    <section>
     <h2>Website &amp; Estimates</h2>
     <p>Information on this website provides an overview of solar solutions offered by {data.company}. Final system specifications, energy savings projections, permitting, and pricing are confirmed following a property assessment and written quote.</p>
    </section>
    <section>
     <h2>Consultations &amp; Inquiries</h2>
     <p>Submitting an inquiry through our <Link href="/contact">contact page</Link> requests a consultation and does not create a binding installation contract until a formal project agreement is signed.</p>
    </section>
    <section>
     <h2>Contact</h2>
     <p>Questions regarding these terms may be sent to <a href={`mailto:${data.email}`}>{data.email}</a> or addressed to {data.address}.</p>
    </section>
   </div>
  </section>
 </main>;
}
