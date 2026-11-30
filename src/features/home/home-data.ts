import { Clock, Layers, Library, Search, ShieldCheck, TrendingUp, Users } from "lucide-react";
import { cn } from "@/lib/utils";

export const COVERS = {
  cleanCode:
    "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=85",
  history:
    "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=85",
  sapiens:
    "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=900&q=85",
  pragmatic:
    "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=900&q=85",
  pather:
    "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=900&q=85",
  algorithms:
    "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=900&q=85",
  reading:
    "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=900&q=85",
  shelf:
    "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=85",
} as const;

export const POPULAR_SEARCH_TERMS = ["Clean Code", "Algorithms", "Sapiens", "Fiction"];

export const POPULAR_COUNTS: Record<string, number> = {
  b1: 128,
  b4: 96,
  b3: 81,
  b2: 64,
  b6: 52,
  b5: 38,
};

export const POPULAR_FALLBACK_COVERS = [
  COVERS.cleanCode,
  COVERS.pragmatic,
  COVERS.sapiens,
  COVERS.history,
];

export const IMPACT_STATS = [
  {
    label: "Total books",
    value: "12,480",
    detail: "catalogued editions",
    icon: Library,
  },
  {
    label: "Active readers",
    value: "3,260",
    detail: "students this year",
    icon: Users,
  },
  {
    label: "Departments",
    value: "04",
    detail: "knowledge streams",
    icon: Layers,
  },
  {
    label: "On-time returns",
    value: "98%",
    detail: "smooth circulation",
    icon: TrendingUp,
  },
];

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Search & Request",
    description:
      "Filter by title, author, ISBN, or shelf availability and place a digital borrow request in one click.",
    icon: Search,
    tone: "bg-primary-soft text-primary-text",
  },
  {
    step: "02",
    title: "Librarian Verification",
    description:
      "Librarians verify copy availability, approve requests, and issue books with automated due dates.",
    icon: ShieldCheck,
    tone: "bg-accent-soft text-ink",
  },
  {
    step: "03",
    title: "Transparent Fine Tracking",
    description:
      "Receive due-date reminders and view exact late-return calculations directly from your student dashboard.",
    icon: Clock,
    tone: "bg-primary-soft text-primary-text",
  },
];

export const GUIDELINES = [
  "Keep your student ID ready when collecting a book from the issue desk.",
  "Return editions on or before the due date shown in your dashboard.",
  "Check your notification tray for approval and due-date reminders.",
];

export const FAQS = [
  {
    question: "How long can I keep a borrowed book?",
    answer:
      "The standard loan period is 14 days from the date of issue. The exact due date is displayed on your borrowed-books page as soon as the librarian approves your request.",
  },
  {
    question: "How many books can I borrow at once?",
    answer:
      "Each student can borrow up to 3 books at a time. You may place a new request once one of your current books has been returned and marked complete.",
  },
  {
    question: "What happens if I return a book late?",
    answer:
      "A late fine of BDT 10/day is charged for each overdue book. The amount is calculated automatically and shown in your fines section until it is paid at the library desk.",
  },
  {
    question: "How do I collect books from the desk?",
    answer:
      "After a librarian approves your request, visit the issue desk with your student ID and the request reference. The librarian will scan the copy and hand it to you.",
  },
];

export function categoryButtonClass(active: boolean) {
  return cn(
    "rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 sm:px-5 sm:text-sm",
    active
      ? "border-primary bg-primary text-on-primary shadow-md shadow-primary/20"
      : "border-base-border bg-base text-ink hover:border-accent hover:bg-accent-soft"
  );
}
