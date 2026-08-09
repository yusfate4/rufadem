import { motion } from 'framer-motion'
import { CONTACT } from '../data'

const Section = ({ title, children }) => (
  <div style={{ marginBottom:36 }}>
    <h2 style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:'1.4rem', fontWeight:800, textTransform:'uppercase', color:'#0a0a0a', marginBottom:12, paddingBottom:8, borderBottom:'2px solid #e0e6ed', letterSpacing:'.5px' }}>{title}</h2>
    <div style={{ fontSize:'.88rem', color:'#606062', lineHeight:1.85 }}>{children}</div>
  </div>
)

export default function Privacy() {
  const updated = 'August 2026'
  return (
    <>
      <section style={{ background:'#0a0a0a', padding:'140px 0 72px', position:'relative' }}>
        <div style={{ position:'absolute', inset:0, background:'linear-gradient(135deg,rgba(0,64,128,.25) 0%,transparent 60%)' }}/>
        <div style={{ maxWidth:1240, margin:'0 auto', padding:'0 var(--g,48px)', position:'relative', zIndex:1 }}>
          <motion.div style={{ fontSize:'.62rem', fontWeight:700, letterSpacing:'3px', textTransform:'uppercase', color:'rgba(255,255,255,.45)', marginBottom:14, display:'flex', alignItems:'center', gap:10 }}
            initial={{opacity:0,x:-16}} animate={{opacity:1,x:0}} transition={{duration:.5}}>
            <span style={{width:20,height:1,background:'rgba(255,255,255,.4)',display:'inline-block'}}/>
            Legal
          </motion.div>
          <motion.h1 style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:'clamp(2.8rem,6vw,5rem)', fontWeight:900, color:'#fff', textTransform:'uppercase', lineHeight:.9, marginBottom:14 }} initial={{opacity:0,y:32}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.2}}>
            PRIVACY<br/><span style={{color:'#1a5799'}}>POLICY.</span>
          </motion.h1>
          <p style={{ color:'rgba(255,255,255,.45)', fontSize:'.88rem' }}>Last updated: {updated}</p>
        </div>
      </section>

      <section style={{ padding:'clamp(48px,6vw,80px) 0', background:'#fff' }}>
        <div style={{ maxWidth:820, margin:'0 auto', padding:'0 var(--g,48px)' }}>

          <Section title="1. Who We Are">
            <p>RUFADEM Communications Ltd ("RUFADEM", "we", "our", "us") operates the website <strong>rufadem.com</strong>. We are a full-service communications agency based in Lagos, Nigeria. We are committed to protecting the personal information you share with us.</p>
            <p style={{marginTop:10}}>Contact us: <a href={`mailto:${CONTACT.email}`} style={{color:'#004080',fontWeight:600}}>{CONTACT.email}</a> · {CONTACT.phones[0]}</p>
          </Section>

          <Section title="2. Information We Collect">
            <p><strong style={{color:'#0a0a0a'}}>Information you provide directly:</strong></p>
            <ul style={{marginLeft:20,marginTop:8,display:'flex',flexDirection:'column',gap:6}}>
              {['Name, email address, phone number when submitting contact or booking forms','Company name and project details submitted through enquiry forms','Your message content and communication preferences','CV/cover letter if applying for a position at RUFADEM'].map(i => <li key={i}>{i}</li>)}
            </ul>
            <p style={{marginTop:12}}><strong style={{color:'#0a0a0a'}}>Information collected automatically:</strong></p>
            <ul style={{marginLeft:20,marginTop:8,display:'flex',flexDirection:'column',gap:6}}>
              {['Browser type and version','Device type and operating system','Pages visited and time spent on site','Referring URL','Approximate geographic location (country/city level)'].map(i => <li key={i}>{i}</li>)}
            </ul>
          </Section>

          <Section title="3. How We Use Your Information">
            {[['To respond to enquiries and provide requested services','Responding to your contact forms, booking requests, and general questions'],['To send relevant communications','Sending confirmation emails, follow-ups, and relevant service information (you can opt out any time)'],['To improve our website','Analysing traffic patterns and user behaviour to enhance site performance'],['To process job applications','Reviewing CVs and applications submitted through our Careers page'],['To comply with legal obligations','Maintaining records as required by applicable law']].map(([h,t]) => (
              <div key={h} style={{marginBottom:10}}><strong style={{color:'#0a0a0a'}}>{h}:</strong> {t}</div>
            ))}
          </Section>

          <Section title="4. Cookies">
            <p>We use cookies and similar tracking technologies to enhance your experience:</p>
            <ul style={{marginLeft:20,marginTop:8,display:'flex',flexDirection:'column',gap:6}}>
              {[['Essential cookies','Required for the site to function. Cannot be disabled.'],['Analytics cookies','Help us understand how visitors interact with the site (e.g. page views, session duration). We use this data in aggregate form only.'],['Preference cookies','Remember your cookie consent choice.']].map(([h,t]) => <li key={h}><strong>{h}:</strong> {t}</li>)}
            </ul>
            <p style={{marginTop:12}}>You can control cookies through your browser settings or by using our cookie consent banner. Note that disabling certain cookies may affect site functionality.</p>
          </Section>

          <Section title="5. Data Sharing">
            <p>We do not sell, rent, or trade your personal information. We may share your data with:</p>
            <ul style={{marginLeft:20,marginTop:8,display:'flex',flexDirection:'column',gap:6}}>
              {['Service providers who assist in our business operations (email delivery, hosting) under strict confidentiality agreements','Legal authorities where required by law','Successor entities in the event of a business acquisition or merger'].map(i=><li key={i}>{i}</li>)}
            </ul>
          </Section>

          <Section title="6. Data Security">
            <p>We implement appropriate technical and organisational measures to protect your personal information against unauthorised access, alteration, disclosure, or destruction. These measures include:</p>
            <ul style={{marginLeft:20,marginTop:8,display:'flex',flexDirection:'column',gap:6}}>
              {['HTTPS/TLS encryption for all data in transit','Form spam prevention using honeypot fields','Regular security reviews of our systems','Limited access to personal data on a need-to-know basis'].map(i=><li key={i}>{i}</li>)}
            </ul>
            <p style={{marginTop:12}}>No method of transmission over the internet is 100% secure. We strive to protect your personal information but cannot guarantee absolute security.</p>
          </Section>

          <Section title="7. Data Retention">
            <p>We retain personal information for as long as necessary to fulfil the purposes outlined in this policy, unless a longer retention period is required by law. In general:</p>
            <ul style={{marginLeft:20,marginTop:8,display:'flex',flexDirection:'column',gap:6}}>
              <li>Contact form submissions: 2 years from last contact</li>
              <li>Job applications: 6 months if unsuccessful, 2 years if hired</li>
              <li>Cookie preference records: 1 year</li>
            </ul>
          </Section>

          <Section title="8. Your Rights">
            <p>Depending on your jurisdiction, you may have the right to:</p>
            <ul style={{marginLeft:20,marginTop:8,display:'flex',flexDirection:'column',gap:6}}>
              {['Access the personal information we hold about you','Correct inaccurate or incomplete data','Request deletion of your personal data','Object to or restrict our processing of your data','Data portability (receive your data in a structured format)','Withdraw consent at any time where processing is based on consent'].map(i=><li key={i}>{i}</li>)}
            </ul>
            <p style={{marginTop:12}}>To exercise any of these rights, contact us at <a href={`mailto:${CONTACT.email}`} style={{color:'#004080',fontWeight:600}}>{CONTACT.email}</a>. We will respond within 30 days.</p>
          </Section>

          <Section title="9. Third-Party Links">
            <p>Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of those sites. We encourage you to read their privacy policies before providing any personal information.</p>
          </Section>

          <Section title="10. Changes to This Policy">
            <p>We may update this Privacy Policy from time to time. We will notify you of significant changes by updating the "Last updated" date at the top of this page. Continued use of our website after changes constitutes acceptance of the updated policy.</p>
          </Section>

          <Section title="11. Contact">
            <p>For any privacy-related questions, requests, or complaints:</p>
            <div style={{background:'#f4f7fb',border:'1px solid #e0e6ed',padding:'20px 24px',marginTop:12}}>
              <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontWeight:800,fontSize:'1.1rem',color:'#0a0a0a',textTransform:'uppercase',marginBottom:8}}>RUFADEM Communications Ltd</div>
              {[['Email',CONTACT.email,`mailto:${CONTACT.email}`],['Phone',CONTACT.phones[0],`tel:${CONTACT.phones[0].replace(/\s/g,'')}`],['Website',CONTACT.website,`https://${CONTACT.website}`]].map(([l,v,h])=>(
                <div key={l} style={{fontSize:'.82rem',color:'#606062',marginBottom:4}}><strong style={{color:'#0a0a0a'}}>{l}:</strong>{' '}<a href={h} style={{color:'#004080'}}>{v}</a></div>
              ))}
            </div>
          </Section>
        </div>
      </section>
    </>
  )
}
