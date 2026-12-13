"use client";
import Link from "next/link";
import Image from "@/components/Img";

const EXPLORE_LINKS = [
  { href: "/training", label: "Training" },
  { href: "/courses", label: "Courses" },
  { href: "/our-work", label: "Our Work" },
];

const ORG_LINKS = [
  { href: "/about", label: "About us", external: false },
  { href: "/about#contact", label: "Contact", external: false },
];

const SOCIALS = [
  {
    label: "X / Twitter",
    href: "https://x.com/okfnepal",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/okfnepal",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/okfnepal/",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="rg-footer site-footer__grid">
          <div>
            <Image
              src="/assets/okf-nepal-logo.png"
              alt="Open Knowledge Foundation Nepal"
              width={0}
              height={40}
              sizes="auto"
              style={{ height: 40, width: "auto" }}
            />
            <p className="t-small" style={{ marginTop: 20, maxWidth: "26em" }}>
              School of Data Nepal is the digital, data and AI literacy initiative
              of Open Knowledge Foundation Nepal, free and open to everyone.
            </p>
            <div className="social">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="footer-heading">Explore</div>
            <div className="footer-links">
              {EXPLORE_LINKS.map(({ href, label }) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="footer-heading">Organisation</div>
            <div className="footer-links">
              {ORG_LINKS.map(({ href, label, external }) =>
                external ? (
                  <a key={href} href={href} target="_blank" rel="noopener noreferrer">
                    {label}
                  </a>
                ) : (
                  <Link key={href} href={href}>
                    {label}
                  </Link>
                )
              )}
            </div>
          </div>

          <div>
            <div className="footer-heading">Contact</div>
            <div className="footer-links">
              <a href="mailto:info@oknp.org">info@oknp.org</a>
              <span style={{ padding: "3px 0" }}>Kathmandu, Nepal</span>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>
            Content licensed under{" "}
            <a
              href="https://creativecommons.org/licenses/by/4.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              CC BY 4.0
            </a>
            .
          </span>
          <span className="t-mono">Open Knowledge Foundation Nepal</span>
        </div>
      </div>
    </footer>
  );
}
