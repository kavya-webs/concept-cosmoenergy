import data from '@/content.json';
import {Reveal,Words} from '@/components/motion';

export const metadata={title:'Privacy Policy'};

export default function Privacy(){
 return <main id="main" className="contact-page">
  <section className="wrap legal-section">
   <Reveal><p className="eyebrow">/ Legal</p></Reveal>
   <Words as="h1" text="Privacy Policy"/>
   <Reveal delay={.15}><p className="legal-lead">How {data.company} handles consultation inquiries and contact details shared through this website.</p></Reveal>
   <div className="legal-card">
    <section>
     <h2>Information You Share</h2>
     <p>When you submit a consultation inquiry or reach out by email, phone, or WhatsApp, we receive the contact and property details you provide so our team can respond with a solar assessment and quote.</p>
    </section>
    <section>
     <h2>How We Use Inquiries</h2>
     <p>Your information is used strictly to communicate about your residential, commercial, or industrial solar project and provide requested support. We do not sell personal contact information to third parties.</p>
    </section>
    <section>
     <h2>Contact Us</h2>
     <p>For privacy questions or to update or remove inquiry details, email <a href={`mailto:${data.email}`}>{data.email}</a> or write to {data.address}.</p>
    </section>
   </div>
  </section>
 </main>;
}
