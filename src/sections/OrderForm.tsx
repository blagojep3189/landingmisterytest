import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import MeshFx from '../components/MeshFx'
import { CheckIcon } from '../components/icons'

gsap.registerPlugin(ScrollTrigger)

const BOXES = ['Mini Box (29,99 €)', 'Premium Box (49,99 €)', 'Ultimate Box (99,99 €)']

function matchBox(name: string) {
  return BOXES.find((b) => b.toLowerCase().startsWith(name.toLowerCase().split(' ')[0])) || BOXES[1]
}

type Props = { defaultBox?: string }

export default function OrderForm({ defaultBox = 'Premium Box' }: Props) {
  const rootRef = useRef<HTMLDivElement>(null)
  const [box, setBox] = useState(() => matchBox(defaultBox))
  const [done, setDone] = useState(false)

  // prati izbor kutije kada korisnik klikne na neku karticu u ponudi
  useEffect(() => {
    setBox(matchBox(defaultBox))
  }, [defaultBox])

  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let ctx: ReturnType<typeof gsap.context> | undefined
    if (!reduce) {
      ctx = gsap.context(() => {
        gsap.from('.of-anim', {
          opacity: 0,
          y: 30,
          duration: 0.7,
          ease: 'power2.out',
          stagger: 0.08,
          scrollTrigger: { trigger: rootRef.current, start: 'top 85%' },
        })
      }, rootRef)
    }
    // lazy sekcija menja visinu stranice -> osveži pozicije ostalih triggera
    ScrollTrigger.refresh()
    return () => ctx?.revert()
  }, [])

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    // TODO: poveži sa bekendom (npr. Supabase / email API) da bi porudžbina stvarno stigla.
    setDone(true)
  }

  return (
    <section id="porudzbina" className="relative py-[30px] md:py-[45px] border-t border-gold/5 overflow-hidden">
      <div className="aurora opacity-50" data-speed="-0.05" />
      <div ref={rootRef} className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8">
        <div className="text-center of-anim">
          <p className="text-gold-bright text-sm font-semibold tracking-[0.2em] uppercase">Poručivanje</p>
          <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white">Naruči svoj Mistery Box</h2>
          <p className="mt-4 text-stone-400">Popuni podatke — javljamo se i potvrđujemo. Plaćanje pouzećem, dostava besplatna.</p>
        </div>

        <div className="relative overflow-hidden glass-gold rounded-3xl p-8 sm:p-10 mt-10 of-anim">
          <MeshFx />
          <div className="relative z-10">
            {done ? (
              <div className="text-center py-6">
                <span className="mx-auto grid place-items-center w-16 h-16 rounded-full bg-gold/20 border border-gold/40 text-gold-bright">
                  <CheckIcon className="w-8 h-8" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-semibold text-white">Hvala na porudžbini!</h3>
                <p className="mt-3 text-stone-300">
                  Tvoj <span className="text-gold-bright font-medium">{box}</span> je rezervisan. Kontaktiraćemo te radi potvrde.
                  Plaćaš pouzećem, dostava je besplatna.
                </p>
                <button onClick={() => setDone(false)} className="btn-skeu-soft mt-7 rounded-full px-6 py-3 cursor-pointer">
                  Nova porudžbina
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="grid sm:grid-cols-2 gap-4" noValidate={false}>
                <div>
                  <label htmlFor="ime" className="block text-sm text-stone-300 mb-1.5">Ime *</label>
                  <input id="ime" name="ime" type="text" required className="field" placeholder="Petar" />
                </div>
                <div>
                  <label htmlFor="prezime" className="block text-sm text-stone-300 mb-1.5">Prezime *</label>
                  <input id="prezime" name="prezime" type="text" required className="field" placeholder="Petrović" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="adresa" className="block text-sm text-stone-300 mb-1.5">Adresa *</label>
                  <input id="adresa" name="adresa" type="text" required className="field" placeholder="Ulica i broj" />
                </div>
                <div>
                  <label htmlFor="grad" className="block text-sm text-stone-300 mb-1.5">Grad *</label>
                  <input id="grad" name="grad" type="text" required className="field" placeholder="Beograd" />
                </div>
                <div>
                  <label htmlFor="posta" className="block text-sm text-stone-300 mb-1.5">Poštanski broj *</label>
                  <input id="posta" name="posta" type="text" inputMode="numeric" required className="field" placeholder="11000" />
                </div>
                <div>
                  <label htmlFor="telefon" className="block text-sm text-stone-300 mb-1.5">Broj mobilnog telefona *</label>
                  <input id="telefon" name="telefon" type="tel" required className="field" placeholder="06x xxx xxxx" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm text-stone-300 mb-1.5">Email (opciono)</label>
                  <input id="email" name="email" type="email" className="field" placeholder="petar@email.rs" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="box" className="block text-sm text-stone-300 mb-1.5">Izaberi kutiju *</label>
                  <select id="box" name="box" required className="field" value={box} onChange={(e) => setBox(e.target.value)}>
                    {BOXES.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2 mt-2">
                  <button type="submit" className="btn-skeu w-full rounded-full px-6 py-4 text-base cursor-pointer">
                    Pošalji porudžbinu
                  </button>
                  <p className="mt-3 text-center text-xs text-stone-500">Sva polja osim email-a su obavezna. Plaćanje pouzećem.</p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
