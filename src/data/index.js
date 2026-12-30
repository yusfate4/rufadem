// ═══════════════════════════════════════════════════
// RUFADEM — CENTRAL DATA FILE (Updated with real data)
// ═══════════════════════════════════════════════════

export const LOGOS = {
  main:    '/assets/Rufadem_Logo.png',
  white:   '/assets/Rufadem_Logo_White.png',
  favicon: '/assets/Rufadem_favicon.png',
}

const PX = (id, w = 800, h = 600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`

export const IMAGES = {
  hero:           PX('1044302', 1920, 1080),
  aboutStory:     PX('3184339', 900, 500),
  aboutOffice:    PX('3184339', 1920, 700),
  servicesBanner: PX('3184360', 1920, 700),
  careersBanner:  PX('1181396', 1920, 700),
  contactBanner:  PX('3182812', 1920, 700),
  bookBanner:     PX('3184465', 1920, 700),
  videoFeatured:  PX('3184306', 900, 600),
}

// ── REAL TEAM (6 members) ──
export const TEAM = [
  {
    id: 1,
    name: 'Adeniyi Ismail Rufai',
    role: 'Founder & CEO',
    bio: 'Visionary entrepreneur and brand strategist who founded RUFADEM Communications with a bold mandate — to build brands that cannot be compared. With deep expertise in integrated communications and business development, he drives the agency\'s vision across every engagement.',
    photo: '/assets/team-adeniyi.jpg',
    initials: 'A',
    linkedin: '#',
  },
  {
    id: 2,
    name: 'Wisdom Onimisi Suleiman',
    role: 'Managing Director',
    bio: 'A seasoned communications leader with a track record of delivering results-driven campaigns across Nigeria and West Africa. As MD, Wisdom oversees agency operations, client relationships, and strategic delivery — ensuring every project is executed to the highest standard.',
    photo: '/assets/team-wisdom.jpg',
    initials: 'W',
    linkedin: '#',
  },
  {
    id: 3,
    name: 'Kabir Abiodun Akinola',
    role: 'Lead Strategy Consultant',
    bio: 'A data-driven strategist with deep expertise in market intelligence, competitive positioning, and campaign architecture. Kabir is the analytical backbone of every RUFADEM engagement — turning insight into decisive, executable strategy.',
    photo: PX('3785079', 600, 720),
    initials: 'K',
    linkedin: '#',
  },
  {
    id: 4,
    name: 'Ridwan Olawale Kamorudeen',
    role: 'Creative Director',
    bio: 'An award-winning creative whose work has shaped brands, moved audiences, and won markets. Ridwan leads RUFADEM\'s creative practice — from brand identity and visual systems to campaign creative and production — with a commitment to excellence in every pixel.',
    photo: PX('5384570', 600, 720),
    initials: 'R',
    linkedin: '#',
  },
  {
    id: 5,
    name: 'Yusuf Ishola Dahud',
    role: 'Head of IT',
    bio: 'Full-stack developer and digital strategist powering RUFADEM\'s digital infrastructure, client web solutions, and technology partnerships. Yusuf bridges the gap between creative vision and technical execution — ensuring every digital touchpoint works flawlessly.',
    photo: '/assets/team-yusuf.jpg',
    initials: 'Y',
    linkedin: '#',
  },
  {
    id: 6,
    name: 'Adebayo Lukman Rufai',
    role: 'Non-Executive Director',
    bio: 'A respected business leader and governance expert who brings decades of corporate experience to the RUFADEM board. As Non-Executive Director, Adebayo provides strategic oversight and ensures the agency upholds the highest standards of integrity and excellence.',
    photo: PX('2379004', 600, 720),
    initials: 'A',
    linkedin: '#',
  },
]

// ── SERVICES ──
export const SERVICES = [
  { num:'01', title:'Strategy & Advisory', slug:'strategy', desc:'Insight-led direction that shapes sustainable growth and brand leadership.', detail:'We provide insight-led direction that shapes sustainable growth and brand leadership. Our strategic engagements go beyond surface-level advice — we embed into your business reality and build frameworks that outlast any single campaign.', items:['Market research & competitive intelligence','Brand positioning architecture','Growth strategy & roadmap','Campaign strategy & planning','Audience segmentation','Performance benchmarking'] },
  { num:'02', title:'Branding & Creative Excellence', slug:'branding', desc:'Compelling identities and campaigns that resonate with target audiences.', detail:'We craft compelling brand identities and creative campaigns that resonate with target audiences. From logo to full campaign creative — everything built to communicate, connect, and convert.', items:['Logo & visual identity systems','Brand guidelines & style frameworks','Campaign creative & art direction','Copywriting & brand voice','Packaging & product design','Brand activation assets'] },
  { num:'03', title:'Integrated Advertising & Media', slug:'advertising', desc:'High-impact, multi-channel strategies that maximise visibility and ROI.', detail:'We design and execute high-impact, multi-channel advertising strategies that maximise visibility and return on investment across TV, radio, print, outdoor, and digital.', items:['Media planning & buying','Cross-channel campaign execution','Out-of-home & traditional media','Campaign performance reporting','Budget optimisation','Media audits'] },
  { num:'04', title:'Digital Marketing & Performance', slug:'digital', desc:'Data, technology, and creativity driving measurable online engagement.', detail:'We leverage data, technology, and creativity to enhance online presence and drive measurable engagement. Every channel optimised, every investment accounted for.', items:['Social media strategy & management','SEO & content marketing','Paid advertising (Meta, Google)','Email marketing & automation','Analytics & performance optimisation','Website strategy & digital presence'] },
  { num:'05', title:'PR & Corporate Communications', slug:'pr', desc:'Reputation management, narrative shaping, and stakeholder relations.', detail:'We manage reputation, shape narratives, and build strategic relationships with key stakeholders. In a world where perception is reality, we ensure yours is exactly what it should be.', items:['Media relations & press placement','Crisis communications','Executive thought leadership','Stakeholder engagement','Internal communications','Corporate storytelling'] },
  { num:'06', title:'Experiential & Market Penetration', slug:'experiential', desc:'Immersive brand experiences that connect directly with consumers.', detail:"We create immersive brand experiences that connect directly with consumers and communities — because the most powerful marketing is the kind people don't just see, they feel.", items:['Brand activations & events','Consumer experience design','Market penetration campaigns','Community engagement programmes','Trade show & exhibition presence','Guerrilla marketing'] },
  { num:'07', title:'Political & Candidate Marketing', slug:'political', desc:'Strategic communication and voter engagement for winning campaigns.', detail:"We provide strategic communication and voter engagement solutions for political campaigns. We know what it takes to win — and we build campaigns with that end in mind from day one.", items:['Campaign strategy & messaging','Voter segmentation & targeting','Political advertising (TV, radio, digital)','Crisis & opposition communications','Ground mobilisation support','Post-election communications'] },
  { num:'08', title:'Production & Brand Collateral', slug:'production', desc:'High-quality production and branded materials for maximum visibility.', detail:'We deliver high-quality production and branded materials that reinforce visibility and consistency. Every touchpoint is an opportunity — we make sure yours are never wasted.', items:['Video & audio production','Photography & content creation','Print & packaging design','Branded merchandise','Annual reports & brand books','Presentation design'] },
]

export const WHY_ITEMS = [
  { icon:'🎯', title:'Insight-Led Strategy', text:'We do not guess. We study your market, your audience, your competitors — then build a strategy rooted in evidence and executed with precision.' },
  { icon:'🤝', title:'The One Table Philosophy', text:"No middlemen. No telephone game. The people working on your brand are the same people you talk to — at the same table, every step of the way." },
  { icon:'🌍', title:'Built for the African Market', text:"We understand the Nigerian consumer and the cultural nuances international agencies miss. Globally informed. Locally precise." },
  { icon:'⚡', title:'Fast. Relentless. Unapologetic.', text:'We move at the speed of opportunity. When a window opens for your brand, we are already through it.' },
  { icon:'📊', title:'Results, Not Reports', text:"Every campaign tied to a real business outcome — not vanity metrics. Success means your numbers moved, not just your awareness." },
]

export const STATS = [
  { value:5,   suffix:'+',  label:'Years of Excellence' },
  { value:8,   suffix:'+',  label:'Service Areas' },
  { value:100, suffix:'%',  label:'Client-First Always' },
  { value:0,   suffix:'%',  label:'Recycled Strategies' },
]

export const PROJECTS = [
  { id:1, title:'360° Integrated Brand Campaign', cat:'campaign', catLabel:'Campaign', img:PX('3184292',700,500), imgLarge:PX('3184292',900,600), services:'Strategy · Media · Digital · PR', challenge:'The client needed to reintroduce their brand to a new audience segment while retaining loyal customers — across TV, radio, digital, and on-ground touchpoints simultaneously.', approach:'We developed a unified brand narrative and deployed it across 7 channels simultaneously, with each channel optimised for its specific audience behaviour and content format.', results:[{n:'312%',l:'Brand Awareness'},{n:'4.2M',l:'Total Reach'},{n:'87%',l:'Client Satisfaction'}] },
  { id:2, title:'Complete Brand Identity System', cat:'branding', catLabel:'Branding', img:PX('1181304',700,500), imgLarge:PX('1181304',900,600), services:'Logo · Guidelines · Collateral', challenge:'The client had no consistent visual identity — logo variants, brand colours, and typography were inconsistent across all touchpoints, eroding brand equity.', approach:'We conducted a brand discovery workshop, developed a comprehensive identity system, and delivered a brand book covering all use cases and guidelines.', results:[{n:'100%',l:'Brand Consistency'},{n:'3mo',l:'Delivered'},{n:'8',l:'Asset Packs'}] },
  { id:3, title:'Consumer Brand Activation Tour', cat:'event', catLabel:'Event & Activation', img:PX('2608517',700,500), imgLarge:PX('2608517',900,600), services:'Experiential · On-ground · Media', challenge:'The brand needed to physically connect with consumers in 5 cities within 3 weeks while generating significant earned media and social conversation.', approach:'A touring activation experience with influencer seeding, live coverage, and a UGC strategy that turned attendees into brand ambassadors overnight.', results:[{n:'50K+',l:'Consumers Reached'},{n:'5',l:'Cities in 3 Weeks'},{n:'2.1M',l:'Social Impressions'}] },
  { id:4, title:'Performance Digital Drive', cat:'digital', catLabel:'Digital Marketing', img:PX('3184418',700,500), imgLarge:PX('3184418',900,600), services:'Social · Paid Ads · SEO · Analytics', challenge:'The client had minimal online presence and was losing market share to digitally native competitors acquiring customers at a fraction of the traditional cost.', approach:'Full-funnel digital strategy — content marketing, paid social, Google Ads, and SEO — with weekly optimisation cycles to maximise ROAS.', results:[{n:'5.8x',l:'Return on Ad Spend'},{n:'180%',l:'Organic Traffic'},{n:'64%',l:'Cost Per Lead ↓'}] },
  { id:5, title:'Electoral Campaign Strategy', cat:'political', catLabel:'Political Campaign', img:PX('1550337',700,500), imgLarge:PX('1550337',900,600), services:'Strategy · Messaging · Mobilisation', challenge:'The candidate had low name recognition in key districts with 8 weeks to polling day and a limited budget relative to opponents.', approach:'Hyper-targeted constituency messaging, community mobilisation, and aggressive digital voter engagement supplemented by strategic media placement.', results:[{n:'WIN',l:'Final Result'},{n:'+34%',l:'Voter Swing'},{n:'8wk',l:'Turnaround'}] },
  { id:6, title:'Corporate Reputation Management', cat:'pr', catLabel:'PR & Comms', img:PX('3182812',700,500), imgLarge:PX('3182812',900,600), services:'Media · Crisis · Narrative', challenge:'Following a crisis event, the client faced significant negative media coverage and declining stakeholder confidence threatening their market position.', approach:'Three-phase reputation recovery: initial crisis containment, narrative reframing, and a sustained positive media campaign over 6 months.', results:[{n:'94%',l:'Neg Coverage Cleared'},{n:'6mo',l:'Full Recovery'},{n:'3/wk',l:'Major Placements'}] },
  { id:7, title:'Product Launch Campaign', cat:'campaign', catLabel:'Campaign', img:PX('3184465',700,500), imgLarge:PX('3184465',900,600), services:'Brand · ATL · BTL · Digital', challenge:'First-to-market product launch in a competitive category with no existing brand awareness and a tight 6-week go-to-market window.', approach:'Simultaneous brand build and launch campaign across TV, OOH, radio, digital, and trade channels — unified by one bold creative platform.', results:[{n:'#1',l:'Market Position'},{n:'2.8M',l:'Launch Week Reach'},{n:'140%',l:'Sales vs Target'}] },
  { id:8, title:'Conference & Live Coverage', cat:'event', catLabel:'Event & Digital', img:PX('2747449',700,500), imgLarge:PX('2747449',900,600), services:'Events · Social · PR', challenge:'The client wanted to position their annual conference as the premier industry event while maximising reach beyond physical attendees.', approach:'End-to-end event management paired with a robust live social strategy, real-time content creation, and post-event distribution.', results:[{n:'2K+',l:'Attendees'},{n:'4.5M',l:'Digital Reach'},{n:'98%',l:'Satisfaction'}] },
  { id:9, title:'Brand Refresh & Digital Revamp', cat:'branding', catLabel:'Branding · Digital', img:PX('196644',700,500), imgLarge:PX('196644',900,600), services:'Rebrand · Web · Social · Content', challenge:'An established brand with strong offline recognition had failed to translate its equity to digital channels.', approach:'Full brand refresh preserving equity, new website, and a 90-day digital activation plan to build momentum from day one.', results:[{n:'3x',l:'Website Traffic'},{n:'12K',l:'New Followers (90d)'},{n:'220%',l:'Engagement Rate'}] },
]

export const VIDEOS = [
  { title:'RUFADEM — The Full Story', label:'Agency Reel 2026', thumb:PX('3184306',900,600), url:'#' },
  { title:'Brand Activation Lagos', label:'Event Highlights', thumb:PX('2608517',500,300), url:'#' },
  { title:'Campaign Highlights 2025', label:'Creative Reel', thumb:PX('1181304',500,300), url:'#' },
  { title:'Press Conference Coverage', label:'PR Reel', thumb:PX('3182812',500,300), url:'#' },
  { title:'Product Launch Spot', label:'TV Commercial', thumb:PX('3184465',500,300), url:'#' },
]

export const TESTIMONIALS = [
  { quote:'RUFADEM did not just create a campaign for us — they rebuilt how we communicate our brand entirely. The results spoke for themselves within the first quarter.', name:'[Client Name]', role:'[Title], [Company]', initial:'C' },
  { quote:"What sets RUFADEM apart is the depth of thinking that goes into every brief. They do not treat you like a project number — they treat you like a partner at their table.", name:'[Client Name]', role:'[Title], [Company]', initial:'C' },
]

// ── REAL CONTACT INFO (from branding document) ──
export const CONTACT = {
  phones:   ['+234 803 966 4228', '+1 847 454 4135'],
  email:    'services@rufadem.com',
  emailAlt: 'rufadem@yahoo.com',
  whatsapp: '2348039664228',
  website:  'rufadem.com',
  address:  'Block 5, Suits 3, Ayegbaju International Market, Osogbo, Osun State, Nigeria.',
}

export const WORK_FILTERS = [
  { value:'all', label:'All Projects' },
  { value:'campaign', label:'Campaigns' },
  { value:'branding', label:'Branding' },
  { value:'event', label:'Events & Activation' },
  { value:'digital', label:'Digital' },
  { value:'political', label:'Political' },
  { value:'pr', label:'PR & Comms' },
]

// Home removed — logo links to home
export const NAV_LINKS = [
  { label:'About',    path:'/about' },
  { label:'Services', path:'/services' },
  { label:'Our Work', path:'/work' },
  { label:'Careers',  path:'/careers' },
  { label:'Contact',  path:'/contact' },
]

// ── REAL CLIENTS ──
export const CLIENTS = [
  { id:1, name:'CivicIntel',           url:'https://civicIntel.com',  logo:'/assets/logo-civicintel.png',  desc:'Where Civic Data Meets Democratic Integrity' },
  { id:2, name:'GoldenGreys Community Services', url:'https://goldengreys.com', logo:'/assets/logo-goldengreys.png', desc:'Care you can trust. Support you deserve' },
  // Add more clients below as the agency grows:
  // { id:3, name:'Client Name', url:'https://client.com', logo:'/assets/logo-client.png', desc:'...' },
]

export const SOCIAL_LINKS = [
  { name:'LinkedIn',  url:'https://linkedin.com/company/rufadem-communications-limited', color:'#0A66C2' },
  { name:'Instagram', url:'https://instagram.com/rufademcommunications', color:'#E1306C' },
  { name:'Twitter',   url:'https://twitter.com/rufademcommunications', color:'#1DA1F2' },
  { name:'Facebook',  url:'https://facebook.com/Rufadem-Communications-Limited', color:'#1877F2' },
]
