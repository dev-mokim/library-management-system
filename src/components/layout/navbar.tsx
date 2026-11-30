"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { IconType } from "react-icons";
import {
  HiOutlineArrowRightOnRectangle,
  HiOutlineBars3,
  HiOutlineBookOpen,
  HiOutlineBuildingLibrary,
  HiOutlineHome,
  HiOutlineInformationCircle,
  HiOutlineQuestionMarkCircle,
  HiOutlineSquares2X2,
  HiOutlineUserCircle,
  HiOutlineUserPlus,
  HiOutlineXMark,
} from "react-icons/hi2";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { useScrollDirection } from "@/hooks/use-scroll-direction";
import { cn } from "@/lib/utils";
import { useAuth } from "@/providers/app-providers";

interface NavItem {
  href: string;
  label: string;
  icon: IconType;
}

const navItems: NavItem[] = [
  { href: "/", label: "Home", icon: HiOutlineHome },
  { href: "/books", label: "Books", icon: HiOutlineBookOpen },
  { href: "/categories", label: "Categories", icon: HiOutlineSquares2X2 },
  { href: "/about", label: "About", icon: HiOutlineInformationCircle },
  { href: "/faq", label: "FAQ", icon: HiOutlineQuestionMarkCircle },
];

export function Navbar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { isVisible, isScrolled } = useScrollDirection();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const dashboardHref =
    user?.role === "admin"
      ? "/admin"
      : user?.role === "librarian"
        ? "/librarian"
        : "/student";

  const roleLabel = user
    ? user.role.charAt(0).toUpperCase() + user.role.slice(1)
    : "";

  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    closeMenu();
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 hidden w-full border-b border-base-border transition-transform duration-300 ease-out md:block",
          isVisible ? "translate-y-0" : "-translate-y-full",
          isScrolled ? "bg-base/90 shadow-sm backdrop-blur-md" : "bg-base"
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="group inline-flex shrink-0 cursor-pointer items-center gap-2.5"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-accent/40 bg-accent-soft text-ink transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
              <HiOutlineBuildingLibrary className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="font-serif text-xl font-bold tracking-tight text-ink sm:text-2xl">
              Library<span className="text-primary-text">Hub</span>
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1.5 md:flex"
          >
            {navItems.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium transition-all duration-300 ease-out hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                    isActive
                      ? "bg-primary-soft font-semibold text-primary-text"
                      : "text-ink-muted hover:bg-base-muted hover:text-ink"
                  )}
                >
                  <item.icon className="h-4 w-4" aria-hidden="true" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            <ThemeToggle />
            {user ? (
              <>
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="cursor-pointer gap-2 transition-all duration-300 ease-out hover:-translate-y-0.5"
                >
                  <Link href={dashboardHref} className="cursor-pointer">
                    <HiOutlineUserCircle className="h-4 w-4" aria-hidden="true" />
                    {roleLabel} Panel
                  </Link>
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={logout}
                  className="cursor-pointer gap-2 transition-all duration-300 ease-out hover:-translate-y-0.5"
                >
                  <HiOutlineArrowRightOnRectangle
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                  Sign out
                </Button>
              </>
            ) : (
              <>
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="cursor-pointer gap-2 transition-all duration-300 ease-out hover:-translate-y-0.5"
                >
                  <Link href="/login" className="cursor-pointer">
                    <HiOutlineArrowRightOnRectangle
                      className="h-4 w-4"
                      aria-hidden="true"
                    />
                    Login
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="primary"
                  size="sm"
                  className="cursor-pointer gap-2 transition-all duration-300 ease-out hover:-translate-y-0.5"
                >
                  <Link href="/register" className="cursor-pointer">
                    <HiOutlineUserPlus className="h-4 w-4" aria-hidden="true" />
                    Register
                  </Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      <nav
        aria-label="Mobile navigation"
        className={cn(
          "fixed inset-x-0 bottom-0 z-50 border-t border-base-border bg-base-surface/95 backdrop-blur-md transition-transform duration-300 ease-out md:hidden",
          isVisible ? "translate-y-0" : "translate-y-full"
        )}
      >
        <div className="mx-auto grid max-w-md grid-cols-6 gap-1 px-2 py-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative flex cursor-pointer flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 text-[10px] font-medium transition-all duration-300 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  isActive
                    ? "text-primary-text"
                    : "text-ink-muted hover:bg-primary-soft/60 hover:text-ink"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-3 top-0 h-0.5 rounded-full bg-primary transition-transform duration-300 ease-out",
                    isActive ? "scale-x-100" : "scale-x-0"
                  )}
                />
                <item.icon
                  className={cn(
                    "h-5 w-5 transition-transform duration-300 ease-out",
                    isActive && "-translate-y-0.5"
                  )}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu-drawer"
            className={cn(
              "relative flex cursor-pointer flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 text-[10px] font-medium transition-all duration-300 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
              isMenuOpen
                ? "text-primary-text"
                : "text-ink-muted hover:bg-primary-soft/60 hover:text-ink"
            )}
          >
            <HiOutlineBars3 className="h-5 w-5" aria-hidden="true" />
            <span>Menu</span>
          </button>
        </div>
      </nav>

      <div
        aria-hidden={!isMenuOpen}
        className={cn(
          "fixed inset-0 z-[60] md:hidden transition-opacity duration-300 ease-out",
          isMenuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <button
          type="button"
          aria-label="Close menu"
          tabIndex={isMenuOpen ? 0 : -1}
          onClick={closeMenu}
          className="absolute inset-0 h-full w-full cursor-pointer bg-ink/45 backdrop-blur-sm"
        />

        <aside
          id="mobile-menu-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
          className={cn(
            "absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-3xl border-t border-base-border bg-base-surface px-5 pb-8 pt-5 shadow-2xl transition-transform duration-300 ease-out",
            isMenuOpen ? "translate-y-0" : "translate-y-full"
          )}
        >
          <div className="mx-auto mb-5 h-1 w-10 rounded-full bg-base-border" />

          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary-text">
                LibraryHub
              </p>
              <h2 className="mt-1 font-serif text-xl font-bold text-ink">
                Explore more
              </h2>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={closeMenu}
              aria-label="Close menu"
              className="cursor-pointer text-ink transition-all duration-300 ease-out hover:bg-primary-soft"
            >
              <HiOutlineXMark className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>

          <nav
            aria-label="Mobile drawer navigation"
            className="mt-5 grid grid-cols-2 gap-2"
          >
            {navItems.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className={cn(
                    "flex cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                    isActive
                      ? "bg-primary-soft text-primary-text"
                      : "text-ink-muted hover:bg-base-muted hover:text-ink"
                  )}
                >
                  <item.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-6 space-y-3 border-t border-base-border pt-5">
            <ThemeToggle showLabel />
            {user ? (
              <>
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="w-full cursor-pointer gap-2 transition-all duration-300 ease-out hover:-translate-y-0.5"
                >
                  <Link href={dashboardHref} onClick={closeMenu} className="cursor-pointer">
                    <HiOutlineUserCircle className="h-4 w-4" aria-hidden="true" />
                    {roleLabel} Dashboard
                  </Link>
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    logout();
                    closeMenu();
                  }}
                  className="w-full cursor-pointer gap-2 transition-all duration-300 ease-out hover:-translate-y-0.5"
                >
                  <HiOutlineArrowRightOnRectangle
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                  Sign out
                </Button>
              </>
            ) : (
              <>
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="w-full cursor-pointer gap-2 transition-all duration-300 ease-out hover:-translate-y-0.5"
                >
                  <Link href="/login" onClick={closeMenu} className="cursor-pointer">
                    <HiOutlineArrowRightOnRectangle
                      className="h-4 w-4"
                      aria-hidden="true"
                    />
                    Login
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="primary"
                  size="sm"
                  className="w-full cursor-pointer gap-2 transition-all duration-300 ease-out hover:-translate-y-0.5"
                >
                  <Link href="/register" onClick={closeMenu} className="cursor-pointer">
                    <HiOutlineUserPlus className="h-4 w-4" aria-hidden="true" />
                    Register
                  </Link>
                </Button>
              </>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}
