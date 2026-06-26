# Turmatch

Mobilførst MVP/prototype for en sosial matching- og interesseplattform. Appen bruker mockdata og er bygget for å kunne testes live i nettleser før backend, innlogging, betaling og native app-løp kobles på.

## Innhold

- React + TypeScript + Vite
- Mobilapp-lignende prototype med iPhone-ramme på desktop
- Skjermene For deg, Utforsk, Gruppevisning, Matcher, Meldinger, Varsler og Profil
- Adminside på `/admin`
- Mockdata for profiler, grupper, innlegg, meldinger, varsler, annonser og medlemskap

## Kom i gang

```bash
npm install
npm run dev
```

Åpne URL-en Vite viser i terminalen. Adminpanelet ligger på:

```text
http://localhost:5173/admin
```

## Scripts

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

## Struktur

```text
src/
  components/   Gjenbrukbare UI-komponenter
  data/         Mockdata for MVP-en
  pages/        App- og adminskjermer
  types.ts      Delte TypeScript-typer
```

Første versjon er bevisst frontend-only. Betaling, BankID, SMS, ekte innlogging og database er ikke koblet til.
