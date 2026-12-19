"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { Menu, Moon, Sun, X } from "lucide-react";

const navigation = [
  { name: "Projects", href: "#work" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

const iconButton = "grid size-11 cursor-pointer place-items-center rounded-xl border border-line hover:border-ink";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => setMounted(true), []);

  const links = navigation.map((item) => (
    <Link key={item.name} href={item.href} className="link" onClick={() => setIsOpen(false)}>
      {item.name}
    </Link>
  ));

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/85 backdrop-blur">
      <nav className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="#top" className="flex min-h-11 items-center gap-3 font-display text-lg font-semibold">
          {/* The logo file is solid black, so it is painted as a mask to follow the theme. */}
          <span aria-hidden="true" className="size-8 bg-ink [mask:url(/favicon.svg)_center/contain_no-repeat]" />
          Muhammad Ahmed
        </Link>
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-7 pr-4 md:flex">{links}</div>
          <button
            type="button"
            className={iconButton}
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            aria-label="Switch between light and dark"
          >
            {mounted && (resolvedTheme === "dark" ? <Sun className="size-5" /> : <Moon className="size-5" />)}
          </button>
          <button
            type="button"
            className={`${iconButton} md:hidden`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>
      {isOpen && <div className="wrap flex flex-col pb-4 md:hidden">{links}</div>}
    </header>
  );
}
