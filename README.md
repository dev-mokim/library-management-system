# LibraryHub - Library Management System (Frontend)

Institute: Dinajpur Govt Polytechnic Institute (Department of CST)
Team: DevHub Squad
Stack: Next.js 14 (App Router), TypeScript (Strict Mode), Tailwind CSS, Radix UI (shadcn/ui architecture), TanStack Query, Axios, React Hook Form, Zod, Recharts.

## Design System Rules
- Strict 4-Color Palette (Emerald & Champagne):
  1. base: #F6F6F2 (Warm Off-White)
  2. ink: #0D2B22 (Deep Forest Emerald Ink)
  3. primary: #165B46 (Library Emerald)
  4. accent: #D6B56E (Champagne Gold)
- Typography Pair: Playfair Display (Headings & Book Covers) + Inter (Body & UI Controls).

## Getting Started

1. Open the extracted folder in VS Code.
2. Run:
   npm install
   cp .env.example .env.local
   npm run dev
3. Open http://localhost:3000 in your browser.

## Connecting Your Express.js Backend Later
1. Open .env.local
2. Set NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
3. Set NEXT_PUBLIC_USE_MOCK=false
