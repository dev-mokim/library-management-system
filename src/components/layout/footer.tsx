import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-base-border bg-ink text-base">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <span className="font-serif text-2xl font-bold text-accent">
              LibraryHub
            </span>
            <p className="mt-3 text-sm text-base/75 leading-relaxed">
              Central Library Management System - Department of Computer Science &amp; Technology, Dinajpur Govt Polytechnic Institute.
            </p>
          </div>
          <div>
            <h4 className="font-serif text-base font-semibold text-base">
              Quick Navigation
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-base/75">
              <li><Link href="/books" className="hover:text-accent">Browse Collection</Link></li>
              <li><Link href="/categories" className="hover:text-accent">Academic Categories</Link></li>
              <li><Link href="/login" className="hover:text-accent">Student &amp; Staff Portal</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-serif text-base font-semibold text-base">
              Project Team
            </h4>
            <p className="mt-3 text-sm text-base/75">
              Developed by <span className="text-accent font-medium">DevHub Squad</span>
            </p>
            <p className="mt-1 text-xs text-base/60">
              Organized, Transparent &amp; Digital Library Archive.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
