# Ψητά Κοτόπουλα ΠΕΤΡΟΣ

Premium, responsive website for the family rotisserie in Neos Kosmos, Athens.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Framer Motion
- Lucide Icons

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Configuration

Business details, phones, delivery URLs and social links live in:

`src/lib/site-config.ts`

Set `efoodUrl`, `woltUrl`, `boxUrl`, Facebook and Instagram when the official store links are available. Until then, delivery cards stay inert so they never point to unrelated sites.

Menu products/prices in that file are clearly marked as **placeholders**.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — serve production build
- `python3 scripts/process_assets.py` — regenerate processed brand assets
