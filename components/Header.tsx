"use client"; // runs in the browser, because it checks which page is open

import Link from "next/link";
import { usePathname } from "next/navigation";

// The links shown at the top of every page
const links = [
  { href: "/", label: "Home" },
  { href: "/what-changes", label: "What changes" },
  { href: "/your-dates", label: "Your dates" },
  { href: "/checklist", label: "Checklist" },
];

export default function Header() {
  const currentPage = usePathname();

  return (
    <header className="header">
      <div className="container">
        <Link href="/" className="site-name">
          IAS 1 to IFRS 18
        </Link>
        <nav aria-label="Main">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              // Marks the link of the open page, so it can be underlined
              aria-current={currentPage === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
