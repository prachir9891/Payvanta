import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom'
import {
  ArrowRight, ArrowUpRight, Bell, BookOpen, ChartNoAxesCombined, Check, ChevronDown,
  CircleCheck, CircleHelp, IndianRupee, KeyRound, Landmark, Layers3, Menu, Play,
  Plus, ShieldCheck, Smartphone, Store, X,
} from 'lucide-react'
import '@fontsource-variable/dm-sans'
import { articles, faq, partners } from './content'
import './style.css'

const DeviceScene = lazy(() => import('./DeviceScene'))
const partnerIcons = [Layers3, Store, Landmark]
const resources = [
  { name: 'FAQs', path: '/faq' },
  { name: 'Blog', path: '/blog' },
]
const nav = [
  { name: 'Home', path: '/' },
  { name: 'Platform', path: '/platform' },
  { name: 'Partners', links: partners },
  { name: 'About Us', path: '/about' },
  { name: 'Resources', links: resources },
  { name: 'Contact Us', path: '/contact' },
]

function Logo() {
  return <Link to="/" className="logo" aria-label="Payvanta home">
    <img src="/payvanta.png" alt="Payvanta" />
  </Link>
}

function DemoLink({ role, children = 'Book a demo' }) {
  const query = new URLSearchParams({ topic: 'demo' })
  if (role) query.set('role', role)
  return <Link to={'/contact?' + query} className="button primary">{children}<ArrowUpRight size={19} /></Link>
}

function Header() {
  const [menu, setMenu] = useState(false)
  const [open, setOpen] = useState('')
  const header = useRef(null)
  const location = useLocation()
  function close() {
    setOpen('')
    setMenu(false)
  }
  useEffect(close, [location])
  useEffect(() => {
    function outside(event) {
      if (!header.current.contains(event.target)) close()
    }
    function escape(event) {
      if (event.key === 'Escape') {
        header.current.querySelector('[aria-expanded="true"]')?.focus()
        close()
      }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [])
  return <header ref={header} onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) close()
  }}>
    <div className="wrap flex items-center justify-between">
      <Logo />
      <nav aria-label="Main navigation" id="nav" className={menu ? 'expanded' : ''}>
        {nav.map(({ name, path, links }) => path
          ? <NavLink key={name} to={path} onClick={close}>{name}</NavLink>
          : <div className="relative" key={name}>
            <button aria-expanded={open === name} onClick={() => setOpen(open === name ? '' : name)}
              className={links.some(link => location.pathname.startsWith(link.path)) ? 'active' : ''}>
              {name}<ChevronDown size={15} />
            </button>
            {open === name && <div className="dropdown">
              {links.map(link => <NavLink key={link.path} to={link.path} onClick={close}>{link.name}</NavLink>)}
            </div>}
          </div>)}
      </nav>
      <div className="flex items-center gap-3">
        <DemoLink />
        <button className="menu-toggle" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu}
          aria-controls="nav" onClick={() => { setMenu(!menu); setOpen('') }}>
          {menu ? <X /> : <Menu />}
        </button>
      </div>
    </div>
  </header>
}

function Footer() {
  return <footer>
    <div className="wrap">
      <div className="grid gap-8 sm:grid-cols-3 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="sm:col-span-3 lg:col-span-1">
          <Logo />
          <p className="mt-4 max-w-70">EMI management for India’s smartphone retail and lending networks.</p>
        </div>
        {[
          ['Payvanta', nav.filter(item => item.path && item.path !== '/')],
          ['Partners', partners],
          ['Resources', resources],
        ].map(([heading, links]) => <div key={heading} className="flex flex-col items-start gap-3">
          <strong>{heading}</strong>
          {links.map(link => <Link key={link.path} to={link.path}>{link.name}</Link>)}
        </div>)}
      </div>
      <div className="mt-10 border-t border-rose-100 pt-6 text-sm">© {new Date().getFullYear()} Payvanta</div>
    </div>
  </footer>
}

function HeroArt({ variant }) {
  return <div className="hero-art" aria-hidden="true">
    <div className="halo" />
    <div className="shadow" />
    <Suspense fallback={null}>
      <DeviceScene variant={variant} />
    </Suspense>
    <div className="fallback"><img src="/payvanta.png" alt="" /></div>
    {!variant && <div className="notice reminder">
      <span><Bell /></span>
      <div><strong>EMI reminder</strong><small>Due in 3 days</small></div>
    </div>}
    {!variant && <div className="notice paid">
      <span><Check strokeWidth={3} /></span>
      <div><strong>Payment received</strong><small>₹2,499 credited</small></div>
    </div>}
    <i className="sparkle first" /><i className="sparkle second" /><i className="sparkle third" />
  </div>
}

const journey = [
  [KeyRound, 'Enrol at checkout', 'At the counter, the retailer binds an eligible Android handset to the approved repayment schedule using an assigned activation key.', 'Device enrolled', '6-month EMI plan · ₹2,499/mo'],
  [Bell, 'Automated reminders', 'Proactive notifications reach the buyer ahead of each due date with the instalment amount and authorised payment options.', 'Reminder scheduled', '₹2,499 due in 3 days'],
  [ShieldCheck, 'Policy enforcement', 'If an instalment remains unpaid past the configured grace period, Payvanta applies device restrictions in line with the customer agreement.', 'Access restricted', 'Instalment overdue · Policy active'],
  [CircleCheck, 'Verified restoration', 'Once the lender reconciles the payment against the loan account, device access is restored automatically and the schedule updates.', 'Access restored', '₹2,499 settled · Account current'],
]

function Workflow() {
  const [step, setStep] = useState(0)
  const [Icon, , description, status, detail] = journey[step]
  return <section id="workflow" className="section wrap">
    <div className="center">
      <div className="eyebrow">How it works</div>
      <h2>Automated control from checkout to closure</h2>
    </div>
    <div className="workflow grid gap-8 md:grid-cols-2">
      <div className="flex flex-col gap-3">
        {journey.map(([Symbol, label], index) => <button className="step" key={label}
          aria-pressed={index === step} onClick={() => setStep(index)}>
          <Symbol size={24} />{label}<ArrowRight size={18} className="ml-auto" />
        </button>)}
      </div>
      <div className="preview" aria-live="polite">
        <div className="flex items-center gap-2 text-sm font-semibold"><Smartphone size={18} /> EMI lifecycle preview</div>
        <div className="preview-body" key={step}>
          <div className="mt-6 flex items-center gap-4">
            <span className="symbol"><Icon /></span>
            <div><h3>{status}</h3><p>{detail}</p></div>
          </div>
          <p className="mt-6 border-t border-rose-200 pt-5">{description}</p>
        </div>
      </div>
    </div>
  </section>
}

function PartnerSection() {
  return <section className="section tinted">
    <div className="wrap">
      <div className="center">
        <div className="eyebrow">Ecosystem solutions</div>
        <h2>Purpose-built for every smartphone EMI partner</h2>
      </div>
      <div className="cards">
        {partners.map(({ name, path, summary, cta }, i) => {
          const Icon = partnerIcons[i]
          return <Link className="card" to={path} key={path}>
            <span className="symbol"><Icon /></span>
            <h3>{name}</h3><p>{summary}</p>
            <span className="more">{cta} <ArrowRight size={18} /></span>
          </Link>
        })}
      </div>
    </div>
  </section>
}

function Callout({ role }) {
  return <section className="wrap callout">
    <div><h2>Ready to safeguard your EMI portfolio?</h2><p>Schedule a tailored walkthrough of key inventory, device enrolment, and automated recovery workflows.</p></div>
    <DemoLink role={role} />
  </section>
}

function Home() {
  return <>
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <div className="tag"><span />Smartphone EMI locker platform</div>
          <h1>Smarter EMI<br />recovery for<br /><em>mobile sales.</em></h1>
          <p>Protect financed Android phones, automate payment reminders and track every instalment from one platform.</p>
          <div className="flex flex-wrap gap-3 sm:gap-4">
            <DemoLink>Get started</DemoLink>
            <a href="#workflow" className="button secondary"><Play size={17} fill="currentColor" />How it works</a>
          </div>
        </div>
        <HeroArt />
      </div>
    </section>
    <div className="benefits">
      <div className="wrap">
        {[[ShieldCheck, 'Device protection'], [IndianRupee, 'Payment tracking'], [ChartNoAxesCombined, 'Recovery insights']].map(([Icon, name]) =>
          <div key={name}><Icon />{name}</div>)}
      </div>
    </div>
    <Workflow />
    <PartnerSection />
    <Callout />
  </>
}

function Intro({ label, title, children, variant }) {
  return <div className="intro">
    <div className={variant ? 'wrap illustrated' : 'wrap'}>
      <div>
        <div className="eyebrow">{label}</div>
        <h1>{title}</h1>
        {children}
      </div>
      {variant && <HeroArt variant={variant} />}
    </div>
  </div>
}

function Platform() {
  return <>
    <Intro variant="shield" label="Platform" title="Manage the full life of a financed phone.">
      <p>See how key allocation, device activation and payment tracking work together across your network.</p>
    </Intro>
    <section className="section wrap cards">
      {[
        [KeyRound, 'Key inventory', 'Buy keys in bulk and distribute them by outlet. Check the balance before allocating the next batch.'],
        [Smartphone, 'Device enrolment', 'Connect a supported Android phone to the approved payment schedule at checkout.'],
        [Bell, 'Scheduled reminders', 'Notify customers about upcoming and overdue instalments at the intervals set by your team.'],
        [ShieldCheck, 'Device access', 'Apply restrictions under the agreed policy and restore access once the required payment is verified.'],
        [ChartNoAxesCombined, 'Live reporting', 'Review active phones, overdue amounts and collection activity across retailers.'],
        [Layers3, 'Network management', 'See distributors, stores, customers and financed devices in a single view.'],
      ].map(([Icon, title, copy]) => <div className="card" key={title}>
        <span className="symbol"><Icon /></span><h3>{title}</h3><p>{copy}</p>
      </div>)}
    </section>
    <div className="tinted"><Workflow /></div>
    <Callout />
  </>
}

function PartnerPage({ partner }) {
  return <>
    <Intro variant={partner.variant} label={partner.name} title={partner.title}>
      <p>{partner.intro}</p>
      <DemoLink role={partner.name} />
    </Intro>
    <section className="wrap section">
      <h2>{partner.heading}</h2>
      <div className="cards mt-9">
        {partner.steps.map(([title, copy], index) => <div className="card" key={title}>
          <span className="symbol">{index + 1}</span><h3>{title}</h3><p>{copy}</p>
        </div>)}
      </div>
      <div className="example"><h3>Example</h3><p>{partner.example}</p></div>
    </section>
    <Callout role={partner.name} />
  </>
}

function About() {
  return <>
    <Intro variant="shield" label="About us" title="A clearer way to sell phones on EMI.">
      <p>Payvanta brings India’s mobile retailers, distributors and lending teams together around a shared payment schedule.</p>
    </Intro>
    <section className="section wrap prose">
      <h2>Why Payvanta exists</h2>
      <p>At the counter, a buyer wants to know when the first instalment is due. A retailer needs to know the phone is ready for sale. The lender needs a reliable record of what happens after checkout.</p>
      <p>When each team works from a different record, a simple payment question can take several calls to resolve. Payvanta connects the device, the store and the repayment plan so each partner can act on the same information.</p>
      <h2>What we prioritise</h2>
      <p>Customers should understand their payment dates and device policies before they leave the store. Partners should be able to see which payments are confirmed and which need attention. We build our workflows around those moments.</p>
      <Link className="more" to="/platform">Explore the platform <ArrowRight size={18} /></Link>
    </section>
    <PartnerSection />
    <Callout />
  </>
}

function FAQ() {
  const [filter, setFilter] = useState('All')
  return <>
    <Intro label="FAQs" title="Answers for buyers and partners.">
      <p>Find guidance on EMI dates, device access and activation keys.</p>
    </Intro>
    <section className="wrap section prose">
      <div className="filters">
        {['All', 'Customers', 'Partners'].map(name => <button key={name} aria-pressed={filter === name}
          onClick={() => setFilter(name)}>{name}</button>)}
      </div>
      {faq.filter(([group]) => filter === 'All' || group === filter).map(([, question, answer]) =>
        <details key={question}>
          <summary>{question}<Plus size={20} /></summary>
          <p>{answer}</p>
        </details>)}
      <Link to="/contact" className="more">Ask a question <ArrowRight size={18} /></Link>
    </section>
  </>
}

function Blog() {
  return <>
    <Intro label="Blog" title="Guides for smartphone financing.">
      <p>Practical advice for the people selling, financing and buying phones on EMI.</p>
    </Intro>
    <section className="wrap section cards">
      {articles.map(article => <Link className="card" key={article.slug} to={'/blog/' + article.slug}>
        <span className="eyebrow">{article.category}</span>
        <h3>{article.title}</h3><p>{article.summary}</p>
        <span className="more">Read guide <ArrowRight size={18} /></span>
      </Link>)}
    </section>
  </>
}

function Article() {
  const { slug } = useParams()
  const article = articles.find(item => item.slug === slug)
  if (!article) return <Missing />
  return <>
    <Intro label={article.category} title={article.title}><p>{article.summary}</p></Intro>
    <article className="wrap section prose">
      {article.sections.map(([title, copy]) => <section key={title}><h2>{title}</h2><p>{copy}</p></section>)}
      <Link to="/blog" className="more">All guides <BookOpen size={18} /></Link>
    </article>
  </>
}

function Contact() {
  const { search } = useLocation()
  const query = new URLSearchParams(search)
  const [role, setRole] = useState(query.get('role') || 'Distributors')
  const [status, setStatus] = useState('')
  const demo = query.get('topic') === 'demo'
  const partner = partners.find(item => item.name === role)
  async function submit(event) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget))
    setStatus('sending')
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, topic: demo ? 'Demo' : 'Inquiry' }),
      })
      if (!response.ok || !(await response.json()).saved) throw new Error()
      setStatus('saved')
    } catch {
      setStatus('error')
    }
  }
  return <section className="wrap section contact grid gap-10 lg:grid-cols-2">
    <div>
      <div className="eyebrow">Contact us</div>
      <h1>{demo ? 'Request a demo.' : 'Talk to Payvanta.'}</h1>
      <p>{demo ? 'Tell us about your business so we can tailor the walkthrough to your team.' : 'Share your question about Payvanta, partner onboarding or a financed phone.'}</p>
      <Link to="/faq" className="more"><CircleHelp size={18} />Browse common questions</Link>
    </div>
    {status === 'saved' ? <div className="card" role="status">
      <span className="symbol"><Check /></span>
      <h3>Thank you. We received your request.</h3>
      <p>Our team can use the contact details you provided to follow up.</p>
      <Link to="/" className="more">Return home <ArrowRight size={18} /></Link>
    </div> : <form className="card" onSubmit={submit}>
      <label>Full name<input name="name" autoComplete="name" required maxLength="100" pattern=".*\S.*" /></label>
      <label>Email address<input name="email" type="email" autoComplete="email" required maxLength="200" /></label>
      <label>Phone number (optional)<input name="phone" type="tel" autoComplete="tel" maxLength="20" pattern="[+0-9 \(\)\-]{7,20}" /></label>
      <label>I’m contacting you as
        <select name="role" value={role} onChange={event => setRole(event.target.value)}>
          {partners.map(item => <option key={item.name}>{item.name}</option>)}
          <option>Customer</option><option>Other</option>
        </select>
      </label>
      <label>Message<textarea name="message" rows="4" required maxLength="1500" placeholder={partner?.prompt || 'How can we help?'} /></label>
      {status === 'error' && <p role="alert">Your request could not be saved. Please try again.</p>}
      <button className="button primary" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : demo ? 'Request demo' : 'Send inquiry'}<ArrowRight size={18} />
      </button>
    </form>}
  </section>
}

function Missing() {
  return <Intro label="404" title="Page unavailable."><Link className="more" to="/">Return home <ArrowRight size={18} /></Link></Intro>
}

function App() {
  const location = useLocation()
  useEffect(() => {
    const title = document.querySelector('h1')?.innerText.replaceAll('\n', ' ')
    document.title = location.pathname === '/' ? 'Payvanta | Smartphone EMI Locker Platform' : title + ' | Payvanta'
    if (!location.hash) window.scrollTo(0, 0)

    const cards = Array.from(document.querySelectorAll('.cards .card'))
    if (!cards.length || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }
    const timers = []
    cards.forEach(card => {
      card.classList.remove('reveal-pending', 'reveal-visible')
      card.style.transitionDelay = ''
    })
    const pending = []
    cards.forEach((card, index) => {
      const rect = card.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.92) {
        card.classList.add('reveal-visible')
      } else {
        card.style.transitionDelay = `${(index % 3) * 90}ms`
        card.classList.add('reveal-pending')
        pending.push(card)
      }
    })
    if (!pending.length) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const card = entry.target
        card.classList.remove('reveal-pending')
        card.classList.add('reveal-visible')
        timers.push(window.setTimeout(() => {
          card.style.transitionDelay = ''
        }, 650))
        observer.unobserve(card)
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' })
    pending.forEach(card => observer.observe(card))
    return () => {
      observer.disconnect()
      timers.forEach(id => window.clearTimeout(id))
    }
  }, [location])
  return <>
    <Header />
    <main>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/platform" element={<Platform />} />
        {partners.map(partner => <Route key={partner.path} path={partner.path} element={<PartnerPage partner={partner} />} />)}
        <Route path="/about" element={<About />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<Article />} />
        <Route path="/contact" element={<Contact key={location.search} />} />
        <Route path="*" element={<Missing />} />
      </Routes>
    </main>
    <Footer />
  </>
}

createRoot(document.getElementById('root')).render(<BrowserRouter><App /></BrowserRouter>)
