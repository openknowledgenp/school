"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "@/components/Img";
import { NAV_ITEMS } from "@/lib/data";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="wrap site-header__inner">
          <Link href="/" className="brand" onClick={() => setMenuOpen(false)}>
            <Image
              src="/assets/okf-nepal-logo.png"
              alt="Open Knowledge Foundation Nepal"
              width={0}
              height={32}
              sizes="auto"
              style={{ height: 32, width: "auto" }}
              priority
            />
            <span className="brand__divider" aria-hidden="true" />
            <span className="brand__name">
              School of Data Nepal
              <span>Digital, data &amp; AI literacy</span>
            </span>
          </Link>

          <nav className="nav nav-desktop" aria-label="Main">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="nav__link"
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/training#request-training" className="btn btn--primary nav__cta">
              Request training
            </Link>
          </nav>

          <button
            className="menu-btn nav-mobile-btn"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span style={{ transform: menuOpen ? "translateY(7px) rotate(45deg)" : "none" }} />
            <span style={{ opacity: menuOpen ? 0 : 1 }} />
            <span style={{ transform: menuOpen ? "translateY(-7px) rotate(-45deg)" : "none" }} />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="drawer">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="drawer__link"
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/training#request-training"
            onClick={() => setMenuOpen(false)}
            className="btn btn--primary btn--block"
            style={{ marginTop: 32 }}
          >
            Request a training
          </Link>
          <a href="mailto:info@oknp.org" className="link" style={{ marginTop: 20, textAlign: "center" }}>
            info@oknp.org
          </a>
        </div>
      )}
    </>
  );
}
