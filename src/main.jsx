import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom'
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Bell, BookOpen, ChartNoAxesCombined, Check,
  ChevronDown, CircleCheck, CircleHelp, Clock, IndianRupee, KeyRound, Landmark,
  Layers3, Mail, Menu, MessageSquare, Play, Plus, Search, ShieldCheck, Smartphone,
  Store, X,
} from 'lucide-react'
import '@fontsource-variable/dm-sans'
import { articles, benefits, faq, partners, pillars, platformModules } from './content'
import './style.css'

const DeviceScene = lazy(() => import('./DeviceScene'))
const partnerIcons = [Layers3, Store, Landmark]
const platformIcons = [KeyRound, Smartphone, Bell, ShieldCheck, ChartNoAxesCombined, Layers3]
const benefitIcons = [ShieldCheck, IndianRupee, ChartNoAxesCombined]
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

function trackSpotlight(event) {
  const rect = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
  event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
}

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
          <p className="mt-4 max-w-75">Enterprise EMI management, activation key control, and recovery workflows for India’s smartphone retail and lending networks.</p>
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
      <div className="mt-10 border-t border-rose-100 pt-6 text-sm flex flex-wrap justify-between gap-4">
        <span>© {new Date().getFullYear()} Payvanta. All rights reserved.</span>
        <span>Built for Android EMI financing across India</span>
      </div>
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
  [
    KeyRound,
    'Enrol at checkout',
    'Instant IMEI & plan binding',
    'At the counter, the retailer binds an eligible Android handset to the approved repayment schedule using an assigned activation key.',
    'Device enrolled',
    '6-month EMI plan · ₹2,499/mo',
    'Active protection',
    'Verified at POS',
  ],
  [
    Bell,
    'Automated reminders',
    'Pre-due customer alerts',
    'Proactive notifications reach the buyer ahead of each due date with the exact instalment amount and authorised payment options.',
    'Reminder scheduled',
    '₹2,499 due in 3 days',
    'Pre-due alert sent',
    'Awaiting payment',
  ],
  [
    ShieldCheck,
    'Policy enforcement',
    'Grace-period compliance',
    'If an instalment remains unpaid past the configured grace period, Payvanta applies device restrictions in line with the customer agreement.',
    'Access restricted',
    'Instalment overdue · Policy active',
    'Restriction enabled',
    'Overdue threshold hit',
  ],
  [
    CircleCheck,
    'Verified restoration',
    'Instant unlock on settlement',
    'Once the lender reconciles the payment against the loan account, device access is restored automatically and the schedule updates.',
    'Access restored',
    '₹2,499 settled · Account current',
    'Policy unlocked',
    'UTR reconciled',
  ],
]

function Workflow() {
  const [step, setStep] = useState(0)
  const [Icon, label, , description, status, detail, policyState, syncState] = journey[step]
  return <section id="workflow" className="section wrap">
    <div className="center">
      <div className="eyebrow">How it works</div>
      <h2>Automated control from checkout to closure</h2>
      <p>Follow how Payvanta keeps retailers, buyers, and lenders synchronised across every instalment cycle.</p>
    </div>
    <div className="workflow grid gap-8 md:grid-cols-2">
      <div className="flex flex-col gap-3">
        {journey.map(([Symbol, stepTitle, subtitle], index) => <button className="step" key={stepTitle}
          aria-pressed={index === step} onClick={() => setStep(index)}>
          <span className="step-num">0{index + 1}</span>
          <span className="step-meta">
            <span>{stepTitle}</span>
            <small>{subtitle}</small>
          </span>
          <Symbol size={20} className="ml-auto shrink-0" />
        </button>)}
      </div>
      <div className="preview" aria-live="polite">
        <div>
          <div className="preview-top">
            <div className="flex items-center gap-2 text-sm font-semibold"><Smartphone size={18} /> EMI lifecycle preview</div>
            <span className="preview-badge"><i />Step 0{step + 1} / 04</span>
          </div>
          <div className="preview-track"><span style={{ width: `${(step + 1) * 25}%` }} /></div>
        </div>
        <div className="preview-card" key={label}>
          <div className="flex items-center gap-4">
            <span className="symbol"><Icon /></span>
            <div><h3>{status}</h3><p>{detail}</p></div>
          </div>
          <p className="mt-5 border-t border-rose-100 pt-4">{description}</p>
          <div className="preview-metrics">
            <div><small>Device policy</small><strong>{policyState}</strong></div>
            <div><small>Ledger sync</small><strong>{syncState}</strong></div>
          </div>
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
        <p>Dedicated tools for each stage of financed mobile sales—from key distribution to automated payment recovery.</p>
      </div>
      <div className="cards">
        {partners.map(({ name, path, badge, summary, highlights, cta }, i) => {
          const Icon = partnerIcons[i]
          return <Link className="card" to={path} key={path} onMouseMove={trackSpotlight}>
            <div className="card-head">
              <span className="symbol"><Icon /></span>
              <span className="card-pill"><i />{badge}</span>
            </div>
            <h3>{name}</h3>
            <p>{summary}</p>
            <ul className="card-list">
              {highlights.map(item => <li key={item}><Check size={16} strokeWidth={2.6} /><span>{item}</span></li>)}
            </ul>
            <span className="more">{cta} <ArrowRight size={18} /></span>
          </Link>
        })}
      </div>
    </div>
  </section>
}

function Callout({ role }) {
  return <section className="wrap callout">
    <div>
      <div className="eyebrow">Live walkthrough</div>
      <h2>Ready to safeguard your EMI portfolio?</h2>
      <p>Schedule a tailored walkthrough of key inventory, device enrolment, and automated recovery workflows.</p>
    </div>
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
        {benefits.map(([title, subtitle], i) => {
          const Icon = benefitIcons[i]
          return <div className="benefit-item" key={title}>
            <span className="benefit-icon"><Icon size={22} /></span>
            <div><strong>{title}</strong><span>{subtitle}</span></div>
          </div>
        })}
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
      <p>See how key allocation, device activation, automated reminders, and payment reconciliation work together across your network.</p>
    </Intro>
    <section className="section wrap">
      <div className="center">
        <div className="eyebrow">Core capabilities</div>
        <h2>Six modules built for reliable recovery</h2>
        <p>Every workflow from dealer key provisioning to verified loan unlock runs on one unified architecture.</p>
      </div>
      <div className="cards">
        {platformModules.map(({ code, tag, title, copy }, i) => {
          const Icon = platformIcons[i]
          return <div className="card" key={title} onMouseMove={trackSpotlight}>
            <div className="card-head">
              <span className="symbol"><Icon /></span>
              <span className="card-pill"><i />{code} · {tag}</span>
            </div>
            <h3>{title}</h3>
            <p>{copy}</p>
          </div>
        })}
      </div>
    </section>
    <div className="tinted"><Workflow /></div>
    <Callout />
  </>
}

function PartnerPage({ partner }) {
  return <>
    <Intro variant={partner.variant} label={partner.badge} title={partner.title}>
      <p>{partner.intro}</p>
      <DemoLink role={partner.name} />
    </Intro>
    <section className="wrap section">
      <div className="center">
        <div className="eyebrow">{partner.name} workflow</div>
        <h2>{partner.heading}</h2>
      </div>
      <div className="cards mt-9">
        {partner.steps.map(([title, copy], index) => <div className="card" key={title} onMouseMove={trackSpotlight}>
          <div className="card-head">
            <span className="symbol">0{index + 1}</span>
            <span className="card-pill"><i />Step {index + 1}</span>
          </div>
          <h3>{title}</h3>
          <p>{copy}</p>
        </div>)}
      </div>
      <div className="example">
        <div className="eyebrow">In practice</div>
        <h3>Real-world scenario</h3>
        <p>{partner.example}</p>
      </div>
    </section>
    <Callout role={partner.name} />
  </>
}

function About() {
  return <>
    <Intro variant="shield" label="About us" title="A clearer way to sell phones on EMI.">
      <p>Payvanta brings India’s mobile retailers, distributors and lending teams together around a shared payment schedule.</p>
    </Intro>
    <section className="section wrap">
      <div className="prose mx-auto">
        <h2>Why Payvanta exists</h2>
        <p>At the counter, a buyer wants to know when the first instalment is due. A retailer needs to know the phone is ready for sale. The lender needs a reliable record of what happens after checkout.</p>
        <p>When each team works from a different record, a simple payment question can take several calls to resolve. Payvanta connects the device, the store and the repayment plan so each partner can act on the same information.</p>
      </div>
      <div className="cards mt-12">
        {pillars.map(([title, copy], index) => <div className="card" key={title} onMouseMove={trackSpotlight}>
          <div className="card-head">
            <span className="symbol">0{index + 1}</span>
            <span className="card-pill"><i />Principle</span>
          </div>
          <h3>{title}</h3>
          <p>{copy}</p>
        </div>)}
      </div>
      <div className="prose mx-auto mt-10">
        <Link className="more" to="/platform">Explore the platform <ArrowRight size={18} /></Link>
      </div>
    </section>
    <PartnerSection />
    <Callout />
  </>
}

const faqQuickTopics = ['EMI date', 'activation key', 'restricted', 'pending', 'channel']

function FAQ() {
  const [filter, setFilter] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [openQuestion, setOpenQuestion] = useState(faq[0][1])

  const normalized = searchTerm.trim().toLowerCase()
  const counts = {
    All: faq.length,
    Customers: faq.filter(([group]) => group === 'Customers').length,
    Partners: faq.filter(([group]) => group === 'Partners').length,
  }
  const visibleFaq = faq.filter(([group, question, answer]) => {
    const groupMatch = filter === 'All' || group === filter
    const textMatch = !normalized || question.toLowerCase().includes(normalized) || answer.toLowerCase().includes(normalized)
    return groupMatch && textMatch
  })

  return <>
    <Intro label="Help Center & FAQs" title="Answers for buyers and partners.">
      <p>Search repayment rules, device restriction policies, activation key allocations, and settlement confirmation workflows.</p>
    </Intro>
    <section className="wrap section faq-layout">
      <aside className="faq-side">
        <div className="card" onMouseMove={trackSpotlight}>
          <div className="card-head">
            <span className="symbol"><CircleHelp /></span>
            <span className="card-pill"><i />Quick topics</span>
          </div>
          <h3>Find answers faster</h3>
          <p>Select a common topic below or filter questions by buyer or partner role.</p>
          <div className="faq-topics">
            {faqQuickTopics.map(topic => <button type="button" className="faq-topic" key={topic}
              onClick={() => { setFilter('All'); setSearchTerm(topic) }}>{topic}</button>)}
          </div>
          <Link to="/contact" className="more">Ask our support team <ArrowRight size={17} /></Link>
        </div>
      </aside>

      <div>
        <div className="faq-search">
          <Search size={18} />
          <input
            type="search"
            value={searchTerm}
            onChange={event => setSearchTerm(event.target.value)}
            placeholder="Search FAQs (e.g. EMI date, activation key, pending payment)..."
            aria-label="Search frequently asked questions"
          />
          {searchTerm && <button type="button" className="faq-clear" aria-label="Clear search" onClick={() => setSearchTerm('')}>
            <X size={15} />
          </button>}
        </div>

        <div className="filters" role="group" aria-label="Filter FAQs by audience">
          {['All', 'Customers', 'Partners'].map(name => <button type="button" key={name} aria-pressed={filter === name}
            onClick={() => setFilter(name)}>
            {name}<span>{counts[name]}</span>
          </button>)}
        </div>

        {visibleFaq.length ? <div className="faq-list" key={filter + ':' + normalized}>
          {visibleFaq.map(([group, question, answer], index) => {
            const isOpen = openQuestion === question
            return <div className="faq-item" data-open={isOpen} key={question}
              style={{ animationDelay: `${Math.min(index, 6) * 45}ms` }}>
              <button type="button" className="faq-trigger" aria-expanded={isOpen}
                onClick={() => setOpenQuestion(isOpen ? '' : question)}>
                <span className="faq-q">
                  <span className="faq-tag">{group}</span>
                  <strong>{question}</strong>
                </span>
                <span className="faq-plus"><Plus size={18} /></span>
              </button>
              <div className="faq-panel">
                <div className="faq-panel-inner"><p>{answer}</p></div>
              </div>
            </div>
          })}
        </div> : <div className="card" onMouseMove={trackSpotlight}>
          <span className="symbol"><Search /></span>
          <h3>No matching questions found</h3>
          <p>Try clearing your search filter or reach out to our team directly with your question.</p>
          <div className="flex flex-wrap gap-3">
            <button type="button" className="button secondary" onClick={() => { setFilter('All'); setSearchTerm('') }}>Reset filters</button>
            <Link to="/contact" className="button primary">Contact support <ArrowRight size={17} /></Link>
          </div>
        </div>}
      </div>
    </section>
    <Callout />
  </>
}

function Blog() {
  const [category, setCategory] = useState('All')
  const categories = ['All', 'Retailers', 'Distributors', 'Lenders & NBFCs', 'Customers']
  const featured = articles.find(article => article.featured) || articles[0]
  const filtered = articles.filter(article => {
    if (category === 'All') return article.slug !== featured.slug
    return article.category === category
  })

  return <>
    <Intro label="Playbooks & Guides" title="Guides for smartphone financing.">
      <p>Operational playbooks and practical checklists for distributors, retail stores, lending teams, and EMI customers.</p>
    </Intro>
    <section className="wrap section">
      {category === 'All' && <Link className="card blog-featured" to={'/blog/' + featured.slug} onMouseMove={trackSpotlight}>
        <div className="blog-featured-copy">
          <div className="card-head">
            <span className="card-pill"><i />Featured · {featured.category}</span>
            <span className="text-xs font-semibold text-rose-900/60">{featured.readTime}</span>
          </div>
          <h2>{featured.title}</h2>
          <p>{featured.summary}</p>
          <ul className="card-list">
            {featured.takeaways.map(point => <li key={point}><Check size={16} strokeWidth={2.6} /><span>{point}</span></li>)}
          </ul>
          <span className="more">Read full playbook <ArrowRight size={18} /></span>
        </div>
        <div className="blog-cover" aria-hidden="true">
          <div className="flex items-center justify-between">
            <span className="preview-badge"><i />Counter Playbook</span>
            <span className="symbol"><Store /></span>
          </div>
          <div className="blog-cover-box">
            <strong>5-point handover verification</strong>
            <ul className="card-list">
              <li><Check size={15} strokeWidth={2.6} /><span>IMEI & plan agreement match</span></li>
              <li><Check size={15} strokeWidth={2.6} /><span>First EMI due date walkthrough</span></li>
              <li><Check size={15} strokeWidth={2.6} /><span>Authorised payment & support link</span></li>
            </ul>
          </div>
        </div>
      </Link>}

      <div className="filters" role="group" aria-label="Filter guides by category">
        {categories.map(name => {
          const count = name === 'All' ? articles.length : articles.filter(item => item.category === name).length
          return <button type="button" key={name} aria-pressed={category === name} onClick={() => setCategory(name)}>
            {name}<span>{count}</span>
          </button>
        })}
      </div>

      <div className="cards blog-cards-grid" key={category}>
        {filtered.map(article => <Link className="card" key={article.slug} to={'/blog/' + article.slug} onMouseMove={trackSpotlight}>
          <div className="card-head">
            <span className="card-pill"><i />{article.category}</span>
            <span className="text-xs font-semibold text-rose-900/60">{article.readTime}</span>
          </div>
          <h3>{article.title}</h3>
          <p>{article.summary}</p>
          <ul className="card-list">
            {article.takeaways.map(point => <li key={point}><Check size={16} strokeWidth={2.6} /><span>{point}</span></li>)}
          </ul>
          <span className="more">Read guide <ArrowRight size={18} /></span>
        </Link>)}
      </div>
    </section>
    <Callout />
  </>
}

function Article() {
  const { slug } = useParams()
  const article = articles.find(item => item.slug === slug)
  if (!article) return <Missing />
  const related = articles.filter(item => item.slug !== slug).slice(0, 2)
  return <>
    <Intro label={`${article.category} · ${article.readTime}`} title={article.title}>
      <p>{article.summary}</p>
    </Intro>
    <article className="wrap section prose">
      <Link to="/blog" className="article-back"><ArrowLeft size={16} /> Back to all guides</Link>
      <div className="article-steps">
        {article.sections.map(([title, copy], index) => <section className="article-step-card" key={title}
          style={{ animationDelay: `${index * 60}ms` }}>
          <h2>{title}</h2>
          <p>{copy}</p>
        </section>)}
      </div>
      <div className="mt-14 pt-10 border-t border-rose-100">
        <div className="eyebrow">Continue reading</div>
        <h2 className="mb-6">More financing guides</h2>
        <div className="cards blog-cards-grid">
          {related.map(item => <Link className="card" key={item.slug} to={'/blog/' + item.slug} onMouseMove={trackSpotlight}>
            <div className="card-head">
              <span className="card-pill"><i />{item.category}</span>
              <span className="text-xs font-semibold text-rose-900/60">{item.readTime}</span>
            </div>
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
            <span className="more">Read guide <ArrowRight size={18} /></span>
          </Link>)}
        </div>
      </div>
      <Link to="/blog" className="more mt-8"><BookOpen size={18} /> Browse all playbooks</Link>
    </article>
    <Callout />
  </>
}

const contactSteps = [
  ['Share your network details', 'Tell us your business role, monthly financed volume, or specific support query.'],
  ['Tailored walkthrough', 'Our onboarding specialists walk you through key provisioning, device lock, and reconciliation.'],
  ['Pilot & launch support', 'Get guided setup for supported Android models and repayment policies across your stores.'],
]

function Contact() {
  const { search } = useLocation()
  const query = new URLSearchParams(search)
  const [topic, setTopic] = useState(query.get('topic') === 'demo' ? 'Demo' : 'Inquiry')
  const [role, setRole] = useState(query.get('role') || 'Distributors')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('')
  const [submitted, setSubmitted] = useState(null)
  const isDemo = topic === 'Demo'
  const partner = partners.find(item => item.name === role)

  async function submit(event) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget))
    setStatus('sending')
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, role, topic }),
      })
      if (!response.ok || !(await response.json()).saved) throw new Error()
      setSubmitted({ name: data.name, role, topic })
      setStatus('saved')
    } catch {
      setStatus('error')
    }
  }

  function resetForm() {
    setMessage('')
    setStatus('')
    setSubmitted(null)
  }

  return <>
    <Intro
      label={isDemo ? 'Book a demo' : 'Contact us'}
      title={isDemo ? 'See Payvanta tailored to your EMI network.' : 'Connect with the Payvanta team.'}>
      <p>
        {isDemo
          ? 'Schedule a focused walkthrough of bulk key inventory, point-of-sale Android enrolment, and automated payment recovery.'
          : 'Whether you are a distributor, smartphone retailer, NBFC team, or customer—share your details and we will route you to the right specialist.'}
      </p>
    </Intro>
    <section className="wrap section contact-grid">
      <div className="contact-side">
        <div className="card" onMouseMove={trackSpotlight}>
          <div className="card-head">
            <span className="symbol"><Clock /></span>
            <span className="card-pill"><i />Onboarding flow</span>
          </div>
          <h3>What happens after you reach out</h3>
          <p>Every request is reviewed by a dedicated Payvanta team member familiar with Indian mobile financing workflows.</p>
          <div className="contact-steps">
            {contactSteps.map(([title, copy], index) => <div className="contact-step" key={title}>
              <span className="contact-step-num">0{index + 1}</span>
              <div><strong>{title}</strong><span>{copy}</span></div>
            </div>)}
          </div>
        </div>

        <div className="contact-mini-grid">
          <Link to="/faq" className="card contact-mini" onMouseMove={trackSpotlight}>
            <div className="card-head">
              <span className="symbol"><CircleHelp /></span>
              <span className="card-pill"><i />Self-service</span>
            </div>
            <h3>Buyer & Partner FAQs</h3>
            <p>Quick answers on EMI schedules, pending confirmations, and device unlock status.</p>
            <span className="more">Browse FAQs <ArrowRight size={16} /></span>
          </Link>
          <Link to="/platform" className="card contact-mini" onMouseMove={trackSpotlight}>
            <div className="card-head">
              <span className="symbol"><Layers3 /></span>
              <span className="card-pill"><i />Architecture</span>
            </div>
            <h3>Platform Modules</h3>
            <p>Review key management, enrolment, reminders, and portfolio reporting tools.</p>
            <span className="more">Explore platform <ArrowRight size={16} /></span>
          </Link>
        </div>
      </div>

      {status === 'saved' ? <div className="card contact-success" role="status" onMouseMove={trackSpotlight}>
        <span className="symbol"><Check size={28} /></span>
        <span className="card-pill"><i />Request received</span>
        <h3>Thank you{submitted?.name ? `, ${submitted.name}` : ''}.</h3>
        <p>Your inquiry has been logged securely. Our team will reach out using the contact details you shared.</p>
        <div className="contact-success-meta">
          <span>Type: <strong>{submitted?.topic}</strong></span>
          <span>•</span>
          <span>Profile: <strong>{submitted?.role}</strong></span>
        </div>
        <div className="flex flex-wrap justify-center gap-3 mt-2">
          <button type="button" className="button secondary" onClick={resetForm}>Send another inquiry</button>
          <Link to="/" className="button primary">Return home <ArrowRight size={18} /></Link>
        </div>
      </div> : <form className="card contact-form-card" onSubmit={submit} onMouseMove={trackSpotlight}>
        <div className="card-head">
          <span className="symbol">{isDemo ? <MessageSquare /> : <Mail />}</span>
          <span className="card-pill"><i />Response in 1 business day</span>
        </div>
        <div>
          <h3>{isDemo ? 'Request a live walkthrough' : 'Send us a message'}</h3>
          <p className="mt-1">Choose your inquiry type and role so we can prepare relevant context.</p>
        </div>

        <div className="topic-switch" role="group" aria-label="Inquiry type">
          <button type="button" aria-pressed={isDemo} onClick={() => setTopic('Demo')}>Book a demo</button>
          <button type="button" aria-pressed={!isDemo} onClick={() => setTopic('Inquiry')}>General inquiry</button>
        </div>

        <div className="field-label">
          <span>I’m contacting Payvanta as</span>
          <div className="role-pills" role="group" aria-label="Contact role">
            {[...partners.map(item => item.name), 'Customer', 'Other'].map(item =>
              <button type="button" key={item} className="role-pill" aria-pressed={role === item}
                onClick={() => setRole(item)}>{item}</button>)}
          </div>
          <input type="hidden" name="role" value={role} />
        </div>

        <div className="form-row">
          <label>
            Full name
            <input name="name" placeholder="e.g. Aarav Sharma" autoComplete="name" required maxLength="100" pattern=".*\S.*" />
          </label>
          <label>
            Phone (optional)
            <input name="phone" type="tel" placeholder="+91 98XXX XXXXX" autoComplete="tel" maxLength="20" pattern="[+0-9 \(\)\-]{7,20}" />
          </label>
        </div>

        <label>
          Email address
          <input name="email" type="email" placeholder="you@company.com" autoComplete="email" required maxLength="200" />
        </label>

        <label>
          <span className="field-head">
            <span>Message</span>
            <span className="field-hint">{message.length} / 1500</span>
          </span>
          <textarea
            name="message"
            rows="4"
            required
            maxLength="1500"
            value={message}
            onChange={event => setMessage(event.target.value)}
            placeholder={partner?.prompt || 'Tell us how our team can help you'}
          />
        </label>

        {status === 'error' && <p className="form-alert" role="alert">Your request could not be saved right now. Please check your details and try again.</p>}

        <button className="button primary" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending request…' : isDemo ? 'Request live demo' : 'Send inquiry'}
          <ArrowRight size={18} />
        </button>
      </form>}
    </section>
  </>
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
      if (rect.top < window.innerHeight * 0.94) {
        card.classList.add('reveal-visible')
      } else {
        card.style.transitionDelay = `${(index % 3) * 110}ms`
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
        }, 700))
        observer.unobserve(card)
      }
    }, { threshold: 0.1, rootMargin: '0px 0px -24px 0px' })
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
