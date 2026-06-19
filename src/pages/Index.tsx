import { lazy, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { gsap } from 'gsap'
import Logo from '../components/Logo'
import MeshFx from '../components/MeshFx'
import MagneticButton from '../components/MagneticButton'
import ScrollProgress from '../components/ScrollProgress'
import { useTilt } from '../hooks/useTilt'
import { useSmoothScroll } from '../hooks/useSmoothScroll'
import { useReveal } from '../hooks/useReveal'
import { scrollToId } from '../lib/scroll'
import {
  ArrowDownIcon,
  BurstIcon,
  CardIcon,
  CheckIcon,
  ChevronDownIcon,
  CoinIcon,
  CursorIcon,
  DeviceIcon,
  FacebookIcon,
  GiftIcon,
  HomeIcon,
  InstagramIcon,
  ItemsIcon,
  KitchenIcon,
  MailIcon,
  PackageIcon,
  PhoneIcon,
  PinIcon,
  SparkleIcon,
  StarIcon,
  TiktokIcon,
  ToyIcon,
  TruckIcon,
  WrenchIcon,
} from '../components/icons'

const OrderForm = lazy(() => import('../sections/OrderForm'))

const SECTION = 'relative py-[30px] md:py-[45px] border-t border-gold/5'

/* ============================== DATA ============================== */

const NAV_LINKS = [
  { href: '#o-nama', label: 'O nama' },
  { href: '#ponuda', label: 'Ponuda' },
  { href: '#sadrzaj', label: 'Sadržaj' },
  { href: '#faq', label: 'Pitanja' },
  { href: '#porudzbina', label: 'Poruči' },
]

const HIGHLIGHTS = [
  { Icon: SparkleIcon, title: 'Zagarantovan „Wow“ efekat', desc: 'Svako otvaranje je novo iskustvo i nalet adrenalina. Nikad ne znaš šta te čeka.' },
  { Icon: CoinIcon, title: 'Pametna investicija', desc: 'Plaćaš misteriju, mi isporučujemo čistu vrednost koja premašuje tvoj novac.' },
  { Icon: GiftIcon, title: 'Savršen poklon', desc: 'Želiš da iznenadiš nekoga, a nemaš ideju šta da kupiš? Prepusti taj posao nama.' },
]

type Tier = {
  name: string
  desc: string
  price: string
  items: string
  features: string[]
  variant: 'mini' | 'premium' | 'ultimate'
}

const TIERS: Tier[] = [
  {
    name: 'Mini Box',
    desc: 'Savršen za prvo iznenađenje.',
    price: '29,99',
    items: '5 artikala',
    variant: 'mini',
    features: ['5 pažljivo izabranih artikala', 'Vrednost veća od cene', 'Besplatna dostava', 'Plaćanje pouzećem'],
  },
  {
    name: 'Premium Box',
    desc: 'Najbolji odnos vrednosti i cene.',
    price: '49,99',
    items: '10 artikala',
    variant: 'premium',
    features: ['10 pažljivo izabranih artikala', 'Veća šansa za premium artikle', 'Vrednost veća od cene', 'Besplatna dostava + prioritet'],
  },
  {
    name: 'Ultimate Box',
    desc: 'Za prave ljubitelje iznenađenja.',
    price: '99,99',
    items: '20 artikala',
    variant: 'ultimate',
    features: ['20 pažljivo izabranih artikala', 'Najveća šansa za ekskluzivne artikle', 'Vrednost veća od cene', 'Besplatna dostava + poklon'],
  },
]

const STATS = [
  { count: '700', suffix: '+', label: 'isporučenih kutija' },
  { count: '4.9', decimals: 1, label: 'prosečna ocena' },
  { count: '98', suffix: '%', label: 'zadovoljnih kupaca' },
  { count: '24', suffix: 'h', label: 'obrada porudžbine' },
]

const CATEGORIES = [
  { Icon: SparkleIcon, title: 'Lepota i zdravlje', desc: 'Nega, relaksacija i svakodnevni sjaj.' },
  { Icon: ToyIcon, title: 'Igračke', desc: 'Zabava bez granica za sve uzraste.' },
  { Icon: HomeIcon, title: 'Dom i bašta', desc: 'Praktični i dekorativni predmeti.' },
  { Icon: DeviceIcon, title: 'Inovativni gedžeti', desc: 'Spravice za koje nisi znao da ti trebaju.' },
  { Icon: KitchenIcon, title: 'Kuhinja', desc: 'Genijalni dodaci i pomagala.' },
  { Icon: WrenchIcon, title: 'Alati', desc: 'Korisni alati i pomagala za svaki dom.' },
]

const STEPS = [
  { Icon: CursorIcon, n: '01', title: 'Izaberi kutiju', desc: 'Odaberi Mistery Box sa 5, 10 ili 20 artikala — onaj koji ti najviše odgovara.' },
  { Icon: PackageIcon, n: '02', title: 'Mi pakujemo tajnu', desc: 'Naš tim ručno bira i pakuje artikle tako da vrednost premaši cenu kutije.' },
  { Icon: TruckIcon, n: '03', title: 'Raspakuj avanturu', desc: 'Brza dostava širom Srbije, plaćanje pouzećem. Preseci traku i oduševi se.' },
]

const REVIEWS = [
  { initials: 'MJ', name: 'Marko J.', city: 'Beograd', text: '„Naručio sam Premium Box i oduševljen sam — vrednost je daleko premašila cenu. Onaj osećaj dok presecaš traku je neprocenjiv!”' },
  { initials: 'JP', name: 'Jelena P.', city: 'Novi Sad', text: '„Kupila sam Ultimate Box kao poklon i bio je pun pogodak. 20 artikala, svaki bolji od prethodnog. Preporučujem svima!”' },
  { initials: 'SN', name: 'Stefan N.', city: 'Niš', text: '„Već treća kutija i nijednom nisam bio razočaran. Najbolji način da sebi ulepšaš dan. Plaćanje pouzećem je veliki plus.”' },
]

const FAQS = [
  { q: 'Šta se nalazi u Mistery Box-u?', a: 'Sadržaj je naša strogo čuvana tajna! Svaka kutija sadrži pažljivo odabrane artikle iz kategorija kao što su lepota i zdravlje, igračke, dom i bašta, gedžeti, kuhinja i alati. Broj artikala zavisi od kutije (5, 10 ili 20).' },
  { q: 'Da li je vrednost artikala garantovana?', a: 'Da. Naše neoborivo pravilo je da ukupna vrednost artikala u svakoj kutiji uvek premašuje cenu koju si platio.' },
  { q: 'Koliko traje dostava?', a: 'Porudžbine obrađujemo u roku od 24h, a dostava širom Srbije obično stiže za 2–4 radna dana.' },
  { q: 'Kako mogu da platim?', a: 'Plaćanje je pouzećem — kutiju plaćaš kuriru prilikom preuzimanja, kada je već kod tebe.' },
  { q: 'Da li dostavljate u celoj Srbiji?', a: 'Da, dostavljamo na sve adrese u Srbiji putem kurirske službe. Dostava je besplatna.' },
]

/* ============================== HELPERS ============================== */

function navTo(e: React.MouseEvent, href: string, after?: () => void) {
  e.preventDefault()
  after?.()
  scrollToId(href)
}

/** Reveal wrapper + interaktivni 3D tilt + mesh gradient. */
function TiltCard({
  className = '',
  outerClassName = '',
  style,
  children,
}: {
  className?: string
  outerClassName?: string
  style?: React.CSSProperties
  children: ReactNode
}) {
  const { ref, onMouseMove, onMouseLeave } = useTilt(10)
  return (
    <div className={`reveal ${outerClassName}`} style={{ perspective: '1000px' }}>
      <div
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        style={style}
        className={`tilt relative overflow-hidden ${className}`}
      >
        <MeshFx />
        <div className="tilt-glow" aria-hidden="true" />
        <div className="relative z-10 h-full flex flex-col">{children}</div>
      </div>
    </div>
  )
}

/* ============================== NAVBAR ============================== */

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'glass border-b border-gold/10' : ''}`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-[68px]">
          <a href="#hero" onClick={(e) => navTo(e, '#hero')} className="flex items-center gap-3 cursor-pointer group">
            <Logo className="w-10 h-10 transition-transform duration-300 group-hover:-rotate-6" />
            <span className="font-display font-bold tracking-wide text-[15px] sm:text-base text-white">
              MISTERYBOX <span className="gold-text">SRBIJA</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm text-stone-300">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={(e) => navTo(e, l.href)} className="hover:text-gold-bright transition-colors cursor-pointer">
                {l.label}
              </a>
            ))}
          </nav>

          <MagneticButton href="#porudzbina" className="hidden md:inline-flex px-5 py-2.5 text-sm">
            Poruči odmah
          </MagneticButton>

          <button
            onClick={() => setOpen((o) => !o)}
            className="md:hidden grid place-items-center w-10 h-10 rounded-lg border border-gold/30 text-gold-bright cursor-pointer"
            aria-label="Otvori meni"
            aria-expanded={open}
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-gold/10 bg-ink/95 backdrop-blur-xl">
          <nav className="px-5 py-4 flex flex-col gap-1 text-stone-200">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={(e) => navTo(e, l.href, () => setOpen(false))} className="py-2.5 hover:text-gold-bright transition-colors cursor-pointer">
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}

/* ============================== HERO ============================== */

function Hero() {
  const headRef = useRef<HTMLHeadingElement>(null)

  const particles = useMemo(() => {
    const glyphs = ['?', '✦', '✧', '?', '◆', '?']
    const count = typeof window !== 'undefined' && window.innerWidth < 640 ? 12 : 22
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      glyph: glyphs[Math.floor(Math.random() * glyphs.length)],
      left: Math.random() * 100,
      size: 10 + Math.random() * 26,
      duration: 9 + Math.random() * 12,
      delay: Math.random() * 12,
    }))
  }, [])

  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const ctx = gsap.context(() => {
      gsap.from('.kin-word', { yPercent: 115, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12, delay: 0.15 })
      gsap.to('.kin-float', { y: -8, duration: 2.2, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1 })
    }, headRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-20">
      <div className="aurora" data-speed="-0.08" />
      <div className="grid-fade" />
      <div className="particles" aria-hidden="true">
        {particles.map((p) => (
          <span
            key={p.id}
            className="particle"
            style={{ left: `${p.left}%`, fontSize: `${p.size}px`, animationDuration: `${p.duration}s`, animationDelay: `${p.delay}s` }}
          >
            {p.glyph}
          </span>
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <div className="relative overflow-hidden glass rounded-3xl p-8 sm:p-10 text-center lg:text-left">
            <MeshFx />
            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs sm:text-sm text-gold-bright">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-bright animate-pulse" />
                Raspakuj svoju avanturu
              </span>

              <h1 ref={headRef} className="mt-6 font-display font-extrabold leading-[1.05] text-4xl sm:text-5xl lg:text-6xl text-white">
                <span className="inline-block overflow-hidden align-bottom"><span className="kin-word inline-block">Zaviri</span></span>{' '}
                <span className="inline-block overflow-hidden align-bottom"><span className="kin-word inline-block">u</span></span>{' '}
                <span className="inline-block overflow-hidden align-bottom"><span className="kin-word kin-float inline-block shimmer">nepoznato</span></span>
              </h1>

              <p className="mt-6 text-base sm:text-lg text-stone-300/90 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Zaboravi na obične, predvidljive kupovine. Svaka <span className="text-gold-bright font-medium">Mistery Box</span> kutija krije
                iznenađenje čija je vrednost <span className="text-gold-bright font-medium">uvek veća od cene</span>.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
                <MagneticButton href="#ponuda" className="px-7 py-3.5 text-base">Izaberi svoj box</MagneticButton>
                <MagneticButton href="#kako" variant="soft" className="px-7 py-3.5 text-base">Kako funkcioniše</MagneticButton>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 justify-center lg:justify-start text-sm text-stone-400">
                <span className="inline-flex items-center gap-2"><CheckIcon className="w-5 h-5 text-gold-bright" /> Besplatna dostava</span>
                <span className="inline-flex items-center gap-2"><CardIcon className="w-5 h-5 text-gold-bright" /> Plaćanje pouzećem</span>
                <span className="inline-flex items-center gap-2"><StarIcon className="w-5 h-5 text-gold-bright" /> Ocena 4.9/5</span>
              </div>
            </div>
          </div>

          {/* 3D rotating kraft box */}
          <div className="scene flex justify-center" data-speed="-0.08">
            <div className="box-float relative">
              <div className="box-glow" />
              <div className="box3d">
                <div className="face front"><Logo className="sticker" /></div>
                <div className="face back"><Logo className="sticker" /></div>
                <div className="face right" />
                <div className="face left" />
                <div className="face top"><span className="tape-h" /><span className="tape-v" /></div>
                <div className="face bottom" />
              </div>
              <div className="box-shadow" />
            </div>
          </div>
        </div>
      </div>

      <a href="#o-nama" onClick={(e) => navTo(e, '#o-nama')} className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-stone-500 hover:text-gold-bright transition-colors cursor-pointer" aria-label="Skroluj nadole">
        <ArrowDownIcon className="w-6 h-6 animate-bounce" />
      </a>
    </section>
  )
}

/* ============================== O NAMA ============================== */

function About() {
  return (
    <section id="o-nama" className={`${SECTION} overflow-hidden`}>
      <div className="aurora opacity-40" data-speed="0.05" />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-3xl mx-auto reveal">
          <p className="text-gold-bright text-sm font-semibold tracking-[0.2em] uppercase">Dobrodošli u Mistery Srbija</p>
          <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white">
            Da li se usuđuješ da<br className="hidden sm:block" /> zaviriš u <span className="gold-text">nepoznato</span>?
          </h2>
          <p className="mt-6 text-stone-300/90 leading-relaxed text-lg">
            Zaboravi na obične kupovine gde unapred znaš šta te čeka na pragu. Život je prekratak za dosadne pakete. Vraćamo ti onaj osećaj dečje
            radosti kada otvaraš poklon — a nemaš pojma šta je unutra.
          </p>
        </div>

        <div className="stage3d mt-14 grid md:grid-cols-3 gap-6">
          {HIGHLIGHTS.map(({ Icon, title, desc }) => (
            <div key={title} className="reveal relative overflow-hidden glass-gold rounded-2xl p-8">
              <MeshFx />
              <div className="relative z-10">
                <span className="grid place-items-center w-12 h-12 rounded-xl bg-gold/15 border border-gold/30 text-gold-bright">
                  <Icon className="w-6 h-6" />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-white">{title}</h3>
                <p className="mt-3 text-stone-400 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============================== PONUDA ============================== */

function PriceCard({ tier, onSelect }: { tier: Tier; onSelect: (name: string) => void }) {
  const featured = tier.variant === 'premium'
  const ultimate = tier.variant === 'ultimate'

  return (
    <TiltCard
      outerClassName={featured ? 'lg:-mt-4' : ''}
      className={`rounded-3xl p-8 ${featured ? '' : 'card'}`}
      style={
        featured
          ? {
              background: 'linear-gradient(160deg, rgba(122,98,0,.22), rgba(8,7,5,.96))',
              border: '1px solid rgba(184,147,42,.55)',
              boxShadow: '0 30px 80px -30px rgba(122,98,0,.5)',
            }
          : undefined
      }
    >
      {featured && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 btn-skeu rounded-full px-4 py-1 text-xs font-bold tracking-wide whitespace-nowrap z-20">
          ★ NAJPOPULARNIJI
        </span>
      )}

      <Logo className="w-14 h-14" />

      <div className={`mt-5 ${ultimate ? 'flex items-center justify-between' : ''}`}>
        <h3 className="font-display text-2xl font-semibold text-white">{tier.name}</h3>
        {ultimate && <span className="rounded-full bg-gold/10 border border-gold/30 px-3 py-1 text-xs text-gold-bright">Najveća vrednost</span>}
      </div>
      <p className="mt-1 text-stone-400 text-sm">{tier.desc}</p>

      <div className="mt-6 flex items-end gap-1">
        <span className="font-display text-5xl font-bold price-gold">{tier.price}</span>
        <span className="text-gold-bright mb-1.5">€</span>
      </div>

      <div className={`mt-5 inline-flex items-center gap-2 self-start rounded-full px-4 py-1.5 text-sm text-gold-bright ${featured ? 'bg-gold/20 border border-gold/40' : 'bg-gold/10 border border-gold/30'}`}>
        <ItemsIcon className="w-4 h-4" /> {tier.items}
      </div>

      <ul className="mt-7 space-y-3 text-sm flex-1 text-white">
        {tier.features.map((f) => (
          <li key={f} className="flex gap-3">
            <CheckIcon className="w-5 h-5 text-gold-bright shrink-0" /> <span>{f}</span>
          </li>
        ))}
      </ul>

      <MagneticButton href="#porudzbina" onActivate={() => onSelect(tier.name)} className="mt-8 w-full px-6 py-3.5">
        Poruči {tier.name}
      </MagneticButton>
    </TiltCard>
  )
}

function Pricing({ onSelect }: { onSelect: (name: string) => void }) {
  return (
    <section id="ponuda" className={SECTION}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto reveal">
          <p className="text-gold-bright text-sm font-semibold tracking-[0.2em] uppercase">Naša ponuda</p>
          <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white">Izaberi svoj Mistery Box</h2>
          <p className="mt-4 text-stone-400">Što je veća kutija — to je veće iznenađenje i veća vrednost unutra.</p>
        </div>

        <div className="stage3d mt-14 grid lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {TIERS.map((tier) => (
            <PriceCard key={tier.name} tier={tier} onSelect={onSelect} />
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-stone-500">Sve cene su sa uračunatim PDV-om. Plaćanje pouzećem prilikom dostave.</p>
      </div>
    </section>
  )
}

/* ============================== GARANCIJA ============================== */

function Guarantee() {
  return (
    <section id="garancija" className={`${SECTION} overflow-hidden`}>
      <div className="aurora opacity-60" data-speed="0.06" />
      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8">
        <div className="glass-gold rounded-3xl p-10 sm:p-14 text-center reveal">
          <p className="text-gold-bright text-sm font-semibold tracking-[0.2em] uppercase">Naša najveća tajna</p>
          <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
            Vrednost je <span className="shimmer">uvek veća</span>
            <br className="hidden sm:block" /> od cene koju platiš
          </h2>
          <p className="mt-6 text-stone-300/90 leading-relaxed text-lg max-w-2xl mx-auto">
            U svetu misterija, poverenje je sve. Zato imamo jedno neoborivo pravilo od kojeg nikada ne odstupamo — ukupna vrednost predmeta u tvom
            Mistery Box-u uvek premašuje cenu. Kako nam to uspeva? <span className="text-gold-bright">Neka to ostane naša mala misterija.</span>
          </p>

          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-5">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-display text-4xl font-bold gold-text">
                  <span data-count={s.count} {...(s.decimals ? { 'data-decimals': s.decimals } : {})} {...(s.suffix ? { 'data-suffix': s.suffix } : {})}>
                    0
                  </span>
                </div>
                <p className="mt-2 text-sm text-stone-400">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============================== SADRŽAJ ============================== */

function Categories() {
  return (
    <section id="sadrzaj" className={SECTION}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto reveal">
          <p className="text-gold-bright text-sm font-semibold tracking-[0.2em] uppercase">Sadržaj</p>
          <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white">Šta te čeka unutra?</h2>
          <p className="mt-4 text-stone-400">
            Kod nas nema mesta za beskorisne sitnice. Svaki box je ručno sastavljen od pažljivo odabranih proizvoda iz različitih sfera života.
          </p>
        </div>

        <div className="stage3d mt-14 grid grid-cols-2 lg:grid-cols-3 gap-5">
          {CATEGORIES.map(({ Icon, title, desc }) => (
            <TiltCard key={title} className="card rounded-2xl p-6 text-center">
              <span className="mx-auto grid place-items-center w-12 h-12 rounded-xl bg-gold/10 border border-gold/30 text-gold-bright">
                <Icon className="w-6 h-6" />
              </span>
              <h3 className="mt-4 font-display text-base font-semibold text-white">{title}</h3>
              <p className="mt-2 text-xs text-stone-400">{desc}</p>
            </TiltCard>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-stone-500">Kombinacije su beskrajne — sadržaj svake kutije je naša strogo čuvana tajna.</p>
      </div>
    </section>
  )
}

/* ============================== KAKO FUNKCIONIŠE ============================== */

function HowItWorks() {
  return (
    <section id="kako" className={SECTION}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto reveal">
          <p className="text-gold-bright text-sm font-semibold tracking-[0.2em] uppercase">Jednostavno</p>
          <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white">Kako funkcioniše</h2>
          <p className="mt-4 text-stone-400">Tri koraka do tvog iznenađenja.</p>
        </div>

        <div className="stage3d mt-14 grid md:grid-cols-3 gap-6">
          {STEPS.map(({ Icon, n, title, desc }) => (
            <TiltCard key={n} className="card rounded-2xl p-8">
              <div className="flex items-center justify-between">
                <span className="grid place-items-center w-12 h-12 rounded-xl bg-gold/10 border border-gold/30 text-gold-bright">
                  <Icon className="w-6 h-6" />
                </span>
                <span className="font-display text-5xl font-bold text-white/70">{n}</span>
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold text-white">{title}</h3>
              <p className="mt-3 text-stone-400 leading-relaxed">{desc}</p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============================== RECENZIJE ============================== */

function Reviews() {
  return (
    <section id="recenzije" className={SECTION}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto reveal">
          <p className="text-gold-bright text-sm font-semibold tracking-[0.2em] uppercase">Utisci</p>
          <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white">Šta kažu naši kupci</h2>
        </div>

        <div className="stage3d mt-14 grid md:grid-cols-3 gap-6">
          {REVIEWS.map((r) => (
            <TiltCard key={r.initials} className="card rounded-2xl p-8">
              <div className="flex gap-1 text-gold-bright" aria-label="Ocena 5 od 5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="w-5 h-5" />
                ))}
              </div>
              <blockquote className="mt-5 text-stone-300 leading-relaxed">{r.text}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="grid place-items-center w-10 h-10 rounded-full bg-gold/20 text-gold-bright font-semibold">{r.initials}</span>
                <span>
                  <span className="block text-white font-medium">{r.name}</span>
                  <span className="block text-xs text-stone-500">{r.city}</span>
                </span>
              </figcaption>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============================== FAQ ============================== */

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="card rounded-2xl overflow-hidden reveal">
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer">
        <span className="font-medium text-white">{q}</span>
        <ChevronDownIcon className={`w-5 h-5 text-gold-bright shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <div className="faq-a" style={{ maxHeight: open ? '320px' : '0px' }}>
        <p className="px-6 pb-5 text-stone-400 leading-relaxed">{a}</p>
      </div>
    </div>
  )
}

function Faq() {
  return (
    <section id="faq" className={SECTION}>
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <div className="text-center reveal">
          <p className="text-gold-bright text-sm font-semibold tracking-[0.2em] uppercase">Pomoć</p>
          <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white">Često postavljana pitanja</h2>
        </div>
        <div className="mt-12 space-y-3">
          {FAQS.map((f) => (
            <FaqItem key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============================== FINALNI CTA ============================== */

function FinalCTA() {
  return (
    <section id="cta" className={`${SECTION} overflow-hidden`}>
      <div className="aurora opacity-70" data-speed="0.05" />
      <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 text-center reveal">
        <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs sm:text-sm text-gold-bright">
          <BurstIcon className="w-4 h-4" /> Ograničene količine
        </span>
        <h2 className="mt-6 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white">
          Vreme je da<br className="hidden sm:block" /> <span className="shimmer">presečeš traku</span>
        </h2>
        <p className="mt-5 text-lg text-stone-300/90">Kupi tajnu, otvori vrednost. Naruči svoj Mistery Box danas — plaćaš tek kada stigne.</p>
        <div className="mt-9 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
          <MagneticButton href="#porudzbina" className="px-8 py-4 text-base">Naruči odmah</MagneticButton>
          <MagneticButton href="#faq" variant="soft" className="px-8 py-4 text-base">Imam pitanje</MagneticButton>
        </div>
      </div>
    </section>
  )
}

/* ============================== FOOTER ============================== */

function Footer() {
  return (
    <footer className="border-t border-gold/10 bg-ink-2">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <a href="#hero" onClick={(e) => navTo(e, '#hero')} className="flex items-center gap-3 cursor-pointer">
              <Logo className="w-10 h-10" />
              <span className="font-display font-bold tracking-wide text-white">
                MISTERYBOX <span className="gold-text">SRBIJA</span>
              </span>
            </a>
            <p className="mt-4 text-sm text-stone-400 max-w-sm leading-relaxed">
              Kupi tajnu, otvori vrednost. Mystery Box kutije sa garantovanom vrednošću većom od cene — plaćanje pouzećem.
            </p>
            <p className="mt-3 inline-flex items-center gap-2 text-sm text-gold-bright">
              <TruckIcon className="w-5 h-5" /> Dostava je besplatna širom Srbije.
            </p>
            <div className="mt-5 flex gap-3">
              <a href="#" aria-label="Instagram" className="grid place-items-center w-10 h-10 rounded-lg border border-gold/20 text-stone-300 hover:text-gold-bright hover:border-gold/50 transition-colors cursor-pointer"><InstagramIcon className="w-5 h-5" /></a>
              <a href="#" aria-label="Facebook" className="grid place-items-center w-10 h-10 rounded-lg border border-gold/20 text-stone-300 hover:text-gold-bright hover:border-gold/50 transition-colors cursor-pointer"><FacebookIcon className="w-5 h-5" /></a>
              <a href="#" aria-label="TikTok" className="grid place-items-center w-10 h-10 rounded-lg border border-gold/20 text-stone-300 hover:text-gold-bright hover:border-gold/50 transition-colors cursor-pointer"><TiktokIcon className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white">Navigacija</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-stone-400">
              <li><a href="#o-nama" onClick={(e) => navTo(e, '#o-nama')} className="hover:text-gold-bright transition-colors cursor-pointer">O nama</a></li>
              <li><a href="#ponuda" onClick={(e) => navTo(e, '#ponuda')} className="hover:text-gold-bright transition-colors cursor-pointer">Ponuda</a></li>
              <li><a href="#garancija" onClick={(e) => navTo(e, '#garancija')} className="hover:text-gold-bright transition-colors cursor-pointer">Garancija vrednosti</a></li>
              <li><a href="#sadrzaj" onClick={(e) => navTo(e, '#sadrzaj')} className="hover:text-gold-bright transition-colors cursor-pointer">Sadržaj kutije</a></li>
              <li><a href="#porudzbina" onClick={(e) => navTo(e, '#porudzbina')} className="hover:text-gold-bright transition-colors cursor-pointer">Poruči</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white">Kontakt</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-stone-400">
              <li className="flex items-center gap-2"><MailIcon className="w-4 h-4 text-gold-bright" /> info@misterysrbija.rs</li>
              <li className="flex items-center gap-2"><PhoneIcon className="w-4 h-4 text-gold-bright" /> +381 60 000 0000</li>
              <li className="flex items-center gap-2"><PinIcon className="w-4 h-4 text-gold-bright" /> Srbija</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 hairline flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} Mistery Srbija. Kupite tajnu, otvorite vrednost.</p>
          <p className="flex gap-5">
            <a href="#" className="hover:text-gold-bright transition-colors cursor-pointer">Uslovi korišćenja</a>
            <a href="#" className="hover:text-gold-bright transition-colors cursor-pointer">Politika privatnosti</a>
          </p>
        </div>
      </div>
    </footer>
  )
}

/* ============================== PAGE ============================== */

export default function Index() {
  const [box, setBox] = useState('Premium Box')

  useSmoothScroll()
  useReveal()

  return (
    <div className="bg-ink text-stone-200 font-sans antialiased selection:bg-gold/40">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Pricing onSelect={setBox} />
        <Guarantee />
        <Categories />
        <HowItWorks />
        <Reviews />
        <Faq />
        <FinalCTA />
        <Suspense fallback={<div className="min-h-[640px]" />}>
          <OrderForm defaultBox={box} />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
