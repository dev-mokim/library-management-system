# LibraryHub - Library Management System (Frontend)

Institute: Dinajpur Govt Polytechnic Institute (Department of CST)
Team: DevHub Squad
Stack: Next.js 14 (App Router), TypeScript (Strict Mode), Tailwind CSS, Radix UI (shadcn/ui architecture), TanStack Query, Axios, React Hook Form, Zod, Recharts.

## Design System Rules
- Royal Oxford Navy & Warm Amber Palette:
  1. base: #F8FAFC light / #0B1120 dark
  2. surface: #FFFFFF light / #111827 dark
  3. primary: #1E3A8A light / #3B82F6 dark
  4. accent: #F59E0B light / #FBBF24 dark
  5. banner: #0F172A fixed in both modes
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
