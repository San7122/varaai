import { useEffect, useState } from 'react';

const LINKEDIN = 'https://www.linkedin.com/in/sanjana-thakur-sunzoo/';
const PORTFOLIO = 'https://sanjana-ai-labs.vercel.app/';
const WHATSAPP = 'https://wa.me/9779810573457?text=' + encodeURIComponent('Hi Sanjana, mujhe VaraAI se website / AI ke baare mein baat karni hai. Free audit chahiye.');

const ICONS = {
  ai: 'M12 3a7 7 0 0 1 7 7c0 2.4-1.2 4.2-2.6 5.6-.9.9-1.4 2-1.4 3.4H9c0-1.4-.5-2.5-1.4-3.4C6.2 14.2 5 12.4 5 10a7 7 0 0 1 7-7Zm-3 18h6',
  shop: 'M4 7h16l-1.2 12.2a2 2 0 0 1-2 1.8H7.2a2 2 0 0 1-2-1.8L4 7Zm4 3V6a4 4 0 0 1 8 0v4',
  bolt: 'M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2Z',
  store: 'M4 10v10h16V10M3 6l1.5-3h15L21 6c0 2-1.6 3.5-3.5 3.5C15.7 9.5 14.3 8.6 13.7 7.3 13.1 8.6 11.7 9.5 9.9 9.5 8.1 9.5 6.7 8.6 6.1 7.3 5.5 8.6 4.2 9.5 4 9.5 3.4 9.5 3 9.3 3 10Z',
  clinic: 'M12 21s-7.5-4.6-9.3-9C1.2 8.4 3.4 5 6.7 5c2 0 3.9 1.1 5.3 3 1.4-1.9 3.3-3 5.3-3 3.3 0 5.5 3.4 4 7-1.8 4.4-9.3 9-9.3 9Z',
  chart: 'M4 20V10M10 20V4M16 20v-8M22 20H2',
};

const SERVICES = [
  ['ai', 'AI / ML & LLM Agents', 'Custom AI that works on your own data — chatbots, document processing and smart assistants that answer like your best employee.', ['RAG chatbots on your documents', 'LangGraph AI agents', 'OCR + LLM document automation', 'Predictive analytics']],
  ['shop', 'Web & E-commerce', 'Fast, mobile-first websites and online stores that customers can actually order from — designed to convert, not just to look pretty.', ['Business websites', 'Online stores with UPI / eSewa / Khalti', 'Admin dashboard & orders', 'SEO setup']],
  ['bolt', 'Business Automation', 'Remove repetitive manual work from your daily operations, so your team spends time on customers, not copy-paste.', ['WhatsApp reminders & follow-ups', 'Invoice & report automation', 'Workflow automation', 'Data entry automation']],
  ['store', 'Shop Software', 'Digital bahi-khata for shops — the same thinking behind our own Pasal Manager, already live and free to start.', ['Sales, udhaar & stock', 'Bills & profit/loss', 'WhatsApp payment reminders', 'Hindi / Nepali / English']],
  ['clinic', 'Clinic Software', 'Simple, reliable systems for clinics and hospitals, like ClinicOS — built for busy staff, not IT departments.', ['Patient records', 'Appointments & billing', 'Reports & dashboards', 'Role-based access']],
  ['chart', 'Dashboards & Analytics', 'See your business clearly — sales, stock, customers and money in one place, updated in real time.', ['Admin dashboards', 'Sales & finance reports', 'Data pipelines', 'Business insights']],
];

const WORK = [
  {
    tag: 'Our own product · Live & free', title: 'Pasal Manager', accent: 'violet',
    text: 'A shop-management / bahi-khata app for small shops in India & Nepal: sales, udhaar with WhatsApp reminders, stock & barcode, bills, expenses and profit/loss, voice entry and offline use — in Hindi, Nepali and English.',
    result: 'Currently free to start · No login needed', href: 'https://pasalmanagers.com', label: 'Visit pasalmanagers.com',
    mock: ['Today’s sales', '₹18,450', 'Udhaar to collect', '12 customers', 'Low stock', '3 items'],
  },
  {
    tag: 'E-commerce · Live', title: 'Black Diamond', accent: 'rose',
    text: 'A complete e-commerce store for a footwear factory in Dharan, Nepal — catalogue, customer accounts, orders, admin dashboard, inventory, coupons, invoice printing and wholesale ordering, in English and Nepali.',
    result: 'Factory-direct store · Wholesale built in', href: 'https://blackdiamondnepal.com', label: 'Visit blackdiamondnepal.com',
    mock: ['New order', 'Heel Sandal · Size 6', 'Wholesale enquiry', 'Via WhatsApp', 'Stock', 'All sizes live'],
  },
  {
    tag: 'Healthcare software', title: 'ClinicOS', accent: 'teal',
    text: 'A smart clinic management system solo-built as a paid freelance project for Fikkal Hospital — helping the clinic run daily operations digitally instead of on paper registers.',
    result: 'Solo-built · Paid client project', href: PORTFOLIO, label: "See it in the founder's portfolio",
    mock: ['Patients today', 'OPD queue live', 'Billing', 'Digital receipts', 'Records', 'Searchable'],
  },
  {
    tag: 'AI automation · Finance', title: 'Document AI at Sara Analytics', accent: 'gold',
    text: 'Production OCR + LLM finance automation that read, extracted and routed financial documents at scale — the kind of AI system we now build for clients.',
    result: '500,000+ documents · 40% less manual review · 3× outreach', href: PORTFOLIO, label: "More in the founder's portfolio",
    mock: ['Documents processed', '500,000+', 'Manual review', '−40%', 'Outreach efficiency', '3×'],
  },
];

const STEPS = [
  ['Consult', 'A free consultation call. We understand your business, your problem and your budget — before you pay anything.'],
  ['Build', 'We design and build your website, store or AI system, and show you progress as it takes shape.'],
  ['Launch', 'We deploy it on your domain, set up payments and SEO where needed, and train you to use it.'],
  ['Support', 'Free support is included with every plan, with affordable monthly maintenance after that.'],
];

const PLANS = [
  { name: 'Starter', who: 'Perfect for small shops & solo owners', price: '₹29,999', time: 'Delivered in 5–7 days', cta: 'Get Started', featured: false,
    items: ['Custom website (up to 5 pages)', 'Mobile-responsive design', 'Contact form + Google Maps', 'Basic SEO setup', 'WhatsApp button integration', '3 months free support'] },
  { name: 'Prosperity', who: 'For growing businesses & online stores', price: '₹89,999', time: 'Delivered in 10–14 days', cta: 'Choose Prosperity', featured: true,
    items: ['Full website (up to 15 pages)', 'E-commerce + UPI / Razorpay', 'Admin dashboard & CMS', '1 automation workflow', 'Financial report module', 'Advanced SEO + speed optimisation', '6 months priority support'] },
  { name: 'Divine', who: 'For clinics & custom AI projects', price: '₹2,29,999', time: 'Delivered in 3–6 weeks', cta: 'Talk to Us', featured: false,
    items: ['Custom pages & modules', 'Full e-commerce suite', 'Advanced automation workflows', 'AI chatbot + smart features', 'Clinic / business portal', 'Cloud hosting & deployment', '1 year dedicated support'] },
];

const ADDONS = [
  ['Monthly Maintenance', 'updates, backups, security', '₹1,999/mo'],
  ['SEO Growth Package', 'monthly SEO + Google ranking work', '₹3,999/mo'],
  ['WhatsApp Automation', 'auto-reply + lead follow-up', '₹4,999/mo'],
  ['AI Chatbot Add-on', 'smart chatbot for any existing site', '₹9,999 one-time'],
];

const FAQS = [
  ['How do we start?', 'With a free consultation call. Tell us about your business and what you want to build — we will suggest the right plan and confirm the exact scope and price before any payment.'],
  ['I run a small shop. Is this for me?', 'Yes. Our own product, Pasal Manager, is made for small shops, and the Starter plan is designed for solo owners who want a professional online presence with WhatsApp ordering.'],
  ['Can you add online payments?', 'Yes — UPI/Razorpay for India and eSewa/Khalti/FonePay options for Nepal, depending on your plan and merchant setup.'],
  ['What happens after launch?', 'Every plan includes free support (3 months to 1 year). After that, monthly maintenance is ₹1,999/mo for updates, backups and security.'],
  ['Do you build custom AI for my business data?', 'Yes. We build RAG chatbots and agents that answer from your own documents, and document-automation systems like the finance AI that processed 500,000+ documents.'],
];

function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}

function Logo() {
  return (
    <a className="logo" href="#top" aria-label="VaraAI home">
      <span className="logo-mark">V</span>
      <span className="logo-text">VaraAI<small>DIVINE INTELLIGENCE</small></span>
    </a>
  );
}

function HeroVisual() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="dash glass">
        <div className="dash-bar"><span /><span /><span /><em>varaai · business dashboard</em></div>
        <div className="dash-body">
          <div className="dash-side"><i className="on" /><i /><i /><i /><i /></div>
          <div className="dash-main">
            <div className="kpis">
              <div><small>Sales today</small><b>₹18,450</b><span className="up">▲ live</span></div>
              <div><small>Orders</small><b>Online</b><span className="up">WhatsApp + web</span></div>
              <div><small>Documents AI</small><b>500k+</b><span className="up">processed</span></div>
            </div>
            <div className="chart">
              {[38, 55, 44, 68, 58, 82, 74, 96].map((h, i) => (
                <span key={i} style={{ height: `${h}%` }} className={i === 7 ? 'hot' : ''} />
              ))}
            </div>
            <div className="dash-row"><span className="dot" /> Pasal Manager — udhaar reminder sent</div>
            <div className="dash-row"><span className="dot gold-dot" /> Black Diamond — new wholesale enquiry</div>
          </div>
        </div>
      </div>
      <div className="float-card fc-chat glass">
        <small>AI Assistant</small>
        <p>“Your pending payments are ready. Shall I send WhatsApp reminders?”</p>
      </div>
      <div className="float-card fc-live glass"><span className="pulse" /> Live products, real businesses</div>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [leadState, setLeadState] = useState('idle');
  const submitLead = async (e) => {
    e.preventDefault();
    setLeadState('sending');
    const data = new FormData(e.target);
    try {
      const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(data).toString() });
      if (!res.ok) throw new Error('failed');
      setLeadState('sent');
      e.target.reset();
    } catch { setLeadState('error'); }
  };

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <div className="bg" aria-hidden="true"><div className="orb o1" /><div className="orb o2" /><div className="orb o3" /></div>

      <header>
        <div className="wrap nav">
          <Logo />
          <button className="burger" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span /><span />
          </button>
          <nav className={`nav-links${menuOpen ? ' open' : ''}`} onClick={() => setMenuOpen(false)}>
            <a href="#services">Services</a>
            <a href="#work">Our Work</a>
            <a href="#process">Process</a>
            <a href="#pricing">Pricing</a>
            <a href="#founder">Founder</a>
            <a className="nav-cta" href="#contact">Free Consultation</a>
          </nav>
        </div>
      </header>

      <main>
        <div className="hero" id="top">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="pill"><span className="pulse" /> AI &amp; Software Studio · India · Nepal · Remote</p>
              <h1>We build AI &amp; software that makes your business <em>prosper.</em></h1>
              <p className="lead">VaraAI is a technology studio inspired by the spirit of prosperity. From an online shop for a small business to AI automation for a growing company — designed, built and supported end-to-end, by the engineer herself.</p>
              <div className="hero-ctas">
                <a className="btn btn-gold" href="#contact">Book a Free Consultation</a>
                <a className="btn btn-ghost" href="#work">See Real Work ↓</a>
              </div>
              <div className="hero-points">
                <span>✓ Free consultation before you pay</span>
                <span>✓ Clear fixed pricing</span>
                <span>✓ Support after launch</span>
              </div>
            </div>
            <HeroVisual />
          </div>
          <div className="wrap">
            <div className="trust glass">
              <span className="trust-label">Live today</span>
              <a href="https://pasalmanagers.com" target="_blank" rel="noopener">Pasal Manager</a><i>✦</i>
              <a href="https://blackdiamondnepal.com" target="_blank" rel="noopener">Black Diamond</a><i>✦</i>
              <span>ClinicOS</span><i>✦</i>
              <span>Finance Document AI</span>
            </div>
            <a className="scroll-hint" href="#services" aria-label="Scroll to services"><span /></a>
          </div>
        </div>

        <section id="services">
          <div className="wrap">
            <div className="sec-head reveal">
              <p className="eyebrow">What we do</p>
              <h2>Services built around <em>your</em> business</h2>
              <p>No bloated packages. We pick the right technology for your size, budget and goal — and explain it in plain language.</p>
            </div>
            <div className="grid3">
              {SERVICES.map(([icon, title, text, items]) => (
                <article className="card glass reveal" key={title}>
                  <div className="icon"><Icon name={icon} /></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="band">
          <div className="wrap">
            <div className="sec-head reveal">
              <p className="eyebrow">Our work</p>
              <h2>Real products. <em>Live</em> on the internet.</h2>
              <p>Not mockups, not promises — click and see them yourself.</p>
            </div>
            <div className="showcase">
              {WORK.map((w, idx) => (
                <article className={`show glass reveal ${idx % 2 ? 'flip' : ''}`} key={w.title}>
                  <div className={`mock ${w.accent}`} aria-hidden="true">
                    <div className="mock-bar"><span /><span /><span /></div>
                    <div className="mock-title">{w.title}</div>
                    <div className="mock-grid">
                      <div><small>{w.mock[0]}</small><b>{w.mock[1]}</b></div>
                      <div><small>{w.mock[2]}</small><b>{w.mock[3]}</b></div>
                      <div><small>{w.mock[4]}</small><b>{w.mock[5]}</b></div>
                    </div>
                    <div className="mock-line w80" /><div className="mock-line w55" />
                  </div>
                  <div className="show-copy">
                    <span className="work-tag">{w.tag}</span>
                    <h3>{w.title}</h3>
                    <p>{w.text}</p>
                    <p className="result">✦ {w.result}</p>
                    <a className="work-link" href={w.href} target="_blank" rel="noopener">{w.label} →</a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="process">
          <div className="wrap">
            <div className="sec-head reveal">
              <p className="eyebrow">How we work</p>
              <h2>A simple, <em>honest</em> process</h2>
              <p>You always know what is being built, what it costs, and when it will be ready.</p>
            </div>
            <div className="steps">
              {STEPS.map(([title, text], i) => (
                <div className="step glass reveal" key={title}>
                  <div className="step-num">{String(i + 1).padStart(2, '0')}</div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="band tight-top">
          <div className="wrap">
            <div className="sec-head reveal">
              <p className="eyebrow">Pricing</p>
              <h2>Clear pricing, <em>no surprises</em></h2>
              <p>Every plan starts with a free consultation call. Final scope is confirmed with you before work begins.</p>
            </div>
            <div className="grid3 price-grid">
              {PLANS.map((plan) => (
                <article className={`card glass price-card reveal${plan.featured ? ' featured' : ''}`} key={plan.name}>
                  {plan.featured && <span className="pop">✦ Most Popular</span>}
                  <h3>{plan.name}</h3>
                  <p className="who">{plan.who}</p>
                  <div className="amount">{plan.price} <small>one-time</small></div>
                  <div className="timeline">{plan.time} · + ₹1,999/mo optional maintenance</div>
                  <ul>{plan.items.map((i) => <li key={i}>{i}</li>)}</ul>
                  <a className={`btn ${plan.featured ? 'btn-gold' : 'btn-ghost'}`} href="#contact">{plan.cta}</a>
                </article>
              ))}
            </div>
            <div className="addons glass reveal">
              <h3>Optional add-ons — add to any plan</h3>
              {ADDONS.map(([name, desc, price]) => (
                <div className="addon-row" key={name}>
                  <span><b>{name}</b> — {desc}</span>
                  <b className="addon-price">{price}</b>
                </div>
              ))}
            </div>
            <p className="note">Need something custom? <a className="work-link" href="#contact">Talk to us for a tailored quote →</a></p>
          </div>
        </section>

        <section id="founder">
          <div className="wrap founder">
            <div className="founder-card glass reveal">
              <div className="monogram"><span>ST</span></div>
              <h3>Sanjana Thakur</h3>
              <p className="role">Founder, VaraAI</p>
              <p>AI/ML engineer building production LLM systems, RAG and agent-based automation — and every product on this page.</p>
              <div className="creds">
                <span>M.S. CS — AI &amp; ML</span><span>LLM · RAG · LangGraph</span>
                <span>React · Python · Node.js</span><span>Finance + Technology</span>
              </div>
            </div>
            <div className="reveal">
              <p className="eyebrow">Meet the founder</p>
              <h2 className="founder-h">Built by an engineer,<br /><em>not an agency template</em></h2>
              <p className="body">VaraAI was founded by <b>Sanjana Thakur</b>, an AI/ML engineer with an M.S. in Computer Science (AI &amp; Machine Learning) and a background in finance. She has built production OCR + LLM finance automation processing 500,000+ documents, a clinic management system for a hospital, and live products used by shops and factories.</p>
              <p className="body">When you work with VaraAI, you talk directly to the person building your product — no middlemen, no hand-offs, no disappearing after launch.</p>
              <div className="founder-ctas">
                <a className="btn btn-gold" href={PORTFOLIO} target="_blank" rel="noopener">Founder's Portfolio</a>
                <a className="btn btn-ghost" href={LINKEDIN} target="_blank" rel="noopener">Connect on LinkedIn</a>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="tight-top">
          <div className="wrap faq-wrap">
            <div className="sec-head reveal"><p className="eyebrow">FAQ</p><h2>Common <em>questions</em></h2></div>
            {FAQS.map(([q, a], i) => (
              <div className={`faq glass reveal${openFaq === i ? ' open' : ''}`} key={q}>
                <button aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                  <span>{q}</span><span className="faq-x">+</span>
                </button>
                <div className="faq-a"><p>{a}</p></div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="tight-top">
          <div className="wrap">
            <div className="cta reveal">
              <p className="eyebrow">Free 15-minute audit</p>
              <h2>Startup ho? Budget kam hai?<br /><em>Koi baat nahi.</em></h2>
              <p>Main personally tumhari website / WhatsApp flow dekh kar 3 specific leaks bataungi — lead kahan miss ho raha hai. Audit bilkul free hai, koi majboori nahi. Website + AI ₹29,999 se shuru.</p>
              <form className="lead-form" name="lead" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={submitLead}>
                <input type="hidden" name="form-name" value="lead" />
                <p hidden><label>Don’t fill this out: <input name="bot-field" /></label></p>
                <input name="name" required placeholder="Tumhara naam *" autoComplete="name" />
                <input name="phone" required placeholder="WhatsApp number *" autoComplete="tel" inputMode="tel" />
                <select name="need" required defaultValue="">
                  <option value="" disabled>Kya chahiye? *</option>
                  <option>Website</option>
                  <option>AI chatbot / WhatsApp agent</option>
                  <option>Website + AI dono</option>
                  <option>E-commerce / shop software</option>
                  <option>Abhi sirf free audit</option>
                </select>
                <textarea name="message" rows="3" placeholder="Apne business ke baare mein 1-2 line (optional)"></textarea>
                <button className="btn btn-gold" type="submit" disabled={leadState === 'sending'}>
                  {leadState === 'sending' ? 'Bhej raha hai…' : 'Free Audit Ke Liye Bhejo'}
                </button>
                {leadState === 'sent' && <p className="lead-ok">Mil gaya! Main personally jald reply karungi. Dhanyavaad 🙏</p>}
                {leadState === 'error' && <p className="lead-err">Form nahi gaya. Neeche LinkedIn par message kar do, main wahan reply karungi.</p>}
              </form>
              <div className="hero-ctas center">
                <a className="btn btn-gold" href={WHATSAPP} target="_blank" rel="noopener">WhatsApp Par Baat Karo</a>
                <a className="btn btn-ghost" href={LINKEDIN} target="_blank" rel="noopener">Message on LinkedIn</a>
                <a className="btn btn-ghost" href={PORTFOLIO} target="_blank" rel="noopener">View Founder's Portfolio</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="foot">
            <div className="foot-about">
              <Logo />
              <p>An AI &amp; software studio bringing digital prosperity to every business — from a small kirana shop to a growing company.</p>
            </div>
            <div><h4>Explore</h4><a href="#services">Services</a><a href="#work">Our Work</a><a href="#pricing">Pricing</a><a href="#faq">FAQ</a></div>
            <div>
              <h4>Our Products</h4>
              <a href="https://pasalmanagers.com" target="_blank" rel="noopener">Pasal Manager</a>
              <a href="https://blackdiamondnepal.com" target="_blank" rel="noopener">Black Diamond</a>
              <a href={PORTFOLIO} target="_blank" rel="noopener">Founder's Portfolio</a>
            </div>
            <div><h4>Connect</h4><a href={LINKEDIN} target="_blank" rel="noopener">LinkedIn</a><a href="#contact">Free Consultation</a></div>
          </div>
          <div className="copy">
            <span>© {new Date().getFullYear()} VaraAI · Founded by Sanjana Thakur</span>
            <span>Delhi NCR, India · Clients in India, Nepal &amp; remote</span>
          </div>
        </div>
      </footer>

      <div className="mobile-cta">
        <a href="#pricing">Pricing</a>
        <a className="mobile-cta-main" href={WHATSAPP} target="_blank" rel="noopener">WhatsApp Karo</a>
      </div>
    </>
  );
}
