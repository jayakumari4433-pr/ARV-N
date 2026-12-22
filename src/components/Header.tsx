"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Menu, Moon, Search, ShoppingBag, Sun, X } from "lucide-react";
import { categories } from "@/lib/data";
import { selectCartCount, useStore } from "@/lib/store";
import { useTheme } from "./Providers";
import SearchBar from "./SearchBar";
import Logo from "./Logo";

const nav = [
  { href: "/category/men", label: "Men" },
  { href: "/category/women", label: "Women" },
  { href: "/category/unisex", label: "Unisex" },
  { href: "/collections", label: "Collections" },
];

export default function Header() {
  const { theme, toggle } = useTheme();
  const cartCount = useStore(selectCartCount);
  const wishCount = useStore((s) => s.wishlist.length);
  const setCartOpen = useStore((s) => s.setCartOpen);
  const hydrated = useStore((s) => s.hydrated);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const iconBtn =
    "grid h-10 w-10 place-items-center rounded-full text-fg transition hover:bg-bg";

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-bg-elevated transition-shadow ${
        scrolled
          ? "border-b border-border shadow-[0_10px_30px_-18px_rgba(34,37,34,0.4)]"
          : "border-b border-transparent"
      }`}
    >
      {/* Announcement bar — hides on scroll for a calmer header */}
      <div
        className={`overflow-hidden bg-[#222522] text-center text-[11px] font-medium uppercase tracking-[0.18em] text-[#f1ede5] transition-all duration-300 ${
          scrolled ? "max-h-0 py-0 opacity-0" : "max-h-10 py-2 opacity-100"
        }`}
      >
        Complimentary shipping over $150 · Free 30-day returns
      </div>

      {/* Main row */}
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4">
        {/* Left: mobile menu + logo */}
        <div className="flex items-center gap-2">
          <button
            aria-label="Menu"
            onClick={() => setMobileOpen(true)}
            className={`${iconBtn} lg:hidden`}
          >
            <Menu width={20} height={20} />
          </button>
          <Logo className="shrink-0" />
        </div>

        {/* Center: nav (desktop) */}
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-9 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="group relative text-[13px] font-medium uppercase tracking-[0.16em] text-fg-muted transition hover:text-fg"
            >
              {n.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-fg transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* Right: actions */}
        <div className="ml-auto flex items-center gap-0.5">
          <button aria-label="Search" onClick={() => setSearchOpen((o) => !o)} className={iconBtn}>
            {searchOpen ? <X width={19} height={19} /> : <Search width={19} height={19} />}
          </button>
          <button aria-label="Toggle theme" onClick={toggle} className={iconBtn}>
            {theme === "dark" ? <Sun width={19} height={19} /> : <Moon width={19} height={19} />}
          </button>
          <Link href="/wishlist" aria-label="Wishlist" className={`relative ${iconBtn}`}>
            <Heart width={19} height={19} />
            {hydrated && wishCount > 0 && (
              <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-[#222522] px-1 text-[9px] font-bold text-[#f1ede5]">
                {wishCount}
              </span>
            )}
          </Link>
          <button aria-label="Bag" onClick={() => setCartOpen(true)} className={`relative ${iconBtn}`}>
            <ShoppingBag width={19} height={19} />
            {hydrated && cartCount > 0 && (
              <motion.span
                key={cartCount}
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                className="absolute right-0.5 top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[9px] font-bold text-[#222522]"
              >
                {cartCount}
              </motion.span>
            )}
          </button>
        </div>
      </div>

      {/* Search panel */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-border"
          >
            <div className="mx-auto max-w-3xl px-4 py-4">
              <SearchBar onNavigate={() => setSearchOpen(false)} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed inset-y-0 left-0 z-50 w-[82%] max-w-sm overflow-y-auto bg-bg-elevated p-6 lg:hidden"
            >
              <div className="mb-8 flex items-center justify-between">
                <Logo onClick={() => setMobileOpen(false)} />
                <button aria-label="Close" onClick={() => setMobileOpen(false)} className={iconBtn}>
                  <X width={22} height={22} />
                </button>
              </div>
              <nav className="space-y-1">
                {nav.map((n) => (
                  <Link
                    key={n.href}
                    href={n.href}
                    onClick={() => setMobileOpen(false)}
                    className="block border-b border-border py-4 font-serif text-2xl transition hover:text-fg-muted"
                  >
                    {n.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-8 space-y-3 text-sm text-fg-muted">
                {categories.map((c) => (
                  <div key={c.slug}>
                    <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-fg-subtle">
                      {c.name}
                    </p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1">
                      {c.subcategories.map((s) => (
                        <Link
                          key={s.slug}
                          href={`/category/${c.slug}?sub=${s.slug}`}
                          onClick={() => setMobileOpen(false)}
                          className="transition hover:text-fg"
                        >
                          {s.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
