export const CATEGORIES = [
  "All",
  "Borrowing & Limits",
  "Returns & Fines",
  "Account & Verification",
] as const;

export type CategoryFilter = (typeof CATEGORIES)[number];
export type FaqCategory = Exclude<CategoryFilter, "All">;

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    category: "Borrowing & Limits",
    question: "How many books can I borrow at once?",
    answer:
      "Each student can borrow up to 3 books at a time. Once a copy is returned and marked complete, you are free to place another request from the catalog.",
  },
  {
    id: "faq-2",
    category: "Borrowing & Limits",
    question: "How long is the standard loan period?",
    answer:
      "The standard loan period is 14 days from the date the librarian issues the book. Your exact due date appears on the borrowed-books page as soon as the request is approved.",
  },
  {
    id: "faq-3",
    category: "Borrowing & Limits",
    question: "How do I request a book online?",
    answer:
      "Search for the title in the catalog, check the available copy count, and select Request to Borrow Book. A librarian reviews the request, confirms the copy, and prepares it for desk pickup.",
  },
  {
    id: "faq-4",
    category: "Borrowing & Limits",
    question: "Can I renew a book or cancel a pending request?",
    answer:
      "A pending request can be cancelled from your requests page while it is still awaiting approval. For an issued book, contact the issue desk before the due date to ask about a renewal.",
  },
  {
    id: "faq-5",
    category: "Returns & Fines",
    question: "What is the late fine policy?",
    answer:
      "Late returns are charged at BDT 10/day for each overdue book. The fine is calculated automatically from the due date until the book is returned.",
  },
  {
    id: "faq-6",
    category: "Returns & Fines",
    question: "Where do I pay my fines?",
    answer:
      "Your fines section shows the exact amount owed. Pay it at the Central Library Desk and the librarian will mark the fine as paid in your record.",
  },
  {
    id: "faq-7",
    category: "Returns & Fines",
    question: "What should I do if a book is lost or damaged?",
    answer:
      "Report a lost or damaged copy to the librarian immediately. The desk will record the issue and explain the replacement or assessment required for that edition.",
  },
  {
    id: "faq-8",
    category: "Returns & Fines",
    question: "Can I return a book before the due date?",
    answer:
      "Yes. Bring the book to the issue desk during library hours and the librarian will mark it returned. Your dashboard and fine status update as soon as it is processed.",
  },
  {
    id: "faq-9",
    category: "Account & Verification",
    question: "How do I create a library account?",
    answer:
      "Select Register, enter your student ID, name, email, and department, then confirm your identity at the library desk during verification.",
  },
  {
    id: "faq-10",
    category: "Account & Verification",
    question: "What do I need to collect an approved book?",
    answer:
      "Bring your student ID and your request reference to the issue desk. The librarian verifies your account, scans the copy, and records the issue date.",
  },
];
