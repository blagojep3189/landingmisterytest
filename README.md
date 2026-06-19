# Mistery Srbija

Landing page za **Mistery Srbija** — Mystery Box prodavnicu. Napravljeno u stacku koji koristi i Lovable: **Vite + React + TypeScript + Tailwind CSS**.

## Pokretanje lokalno

```bash
npm install
npm run dev
```

Otvori adresu koju Vite ispiše (podrazumevano http://localhost:5173).

## Build

```bash
npm run build      # produkcioni build u dist/
npm run preview    # lokalni pregled build-a
```

## Struktura

```
index.html                 # Vite ulazna tačka (+ Google fontovi)
src/
  main.tsx                 # React bootstrap
  App.tsx
  index.css                # Tailwind + custom animacije (glass, 3D box, scroll fx)
  pages/Index.tsx          # cela landing stranica (sve sekcije)
  components/Logo.tsx       # SVG logo (detektiv) — rekreacija
  components/icons.tsx      # SVG ikonice
  hooks/useLandingEffects.ts # reveal + parallax + 3D tilt + brojači
legacy/                    # stara standalone HTML verzija (van app-a, u .gitignore)
```

## Boje brenda

- Zlatna: `#7a6200`
- Bela: `#ffffff`
- Crna: `#000000`

(Za čitljivost na crnoj podlozi koriste se i svetlije nijanse zlata: `#b8932a`, `#e3c04a`.)

## Prebacivanje u Lovable preko GitHub-a

Lovable **ne uvozi** postojeći repo direktno (sync je Lovable → GitHub). Postupak:

1. Napravi **prazan projekat** u Lovable.
2. Poveži ga sa GitHub-om (Settings → Git → GitHub) — Lovable napravi repo.
3. Kloniraj taj repo lokalno, ubaci sadržaj ovog projekta, `git push`.
4. Lovable povuče izmene nazad (dvosmeran sync na aktivnoj grani).

## Napomene

- Logo u `src/components/Logo.tsx` je SVG **rekreacija**. Za 1:1 brend, zameni originalnim logo fajlom u `public/` i koristi `<img>`.
- Produkt slike ubaci u `public/images/` pa ih referenciraj sa `/images/...`.
