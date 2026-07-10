"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Icon from "@/components/ui/Icon";

const finderPageRoutes = ["/v6", "/v6/course/list"];

const learnerNavLinks = [{ href: "/v6/course/list", label: "강의" }];

export function V6Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const hasInPageFinder = finderPageRoutes.includes(pathname ?? "");
  const finderHref = hasInPageFinder ? "#v6-finder" : "/v6/course/list#v6-finder";

  return (
    <header className="v6-topbar">
      <div className="v6-container">
        <Link href="/v6" className="v6-brand">
          <span className="v6-brand-mark">tL</span>
          tubeLearn
        </Link>
        <a href={finderHref} className="v6-finder-trigger">
          <Icon name="grid" size={16} />
          교육 찾기
        </a>
        <label className="v6-search">
          <Icon name="search" size={18} />
          <input type="search" placeholder="배우고 싶은 GMP 강의를 검색하세요" />
        </label>
        <nav className="v6-nav" aria-label="v6 navigation">
          {learnerNavLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
          <Link href="/v6/course/view" className="v6-myclass">
            <Icon name="book" size={15} />
            내 학습
          </Link>
          <button
            type="button"
            className="v6-nav-toggle"
            aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? "close" : "hamburger"} size={20} />
          </button>
        </nav>
      </div>
      {menuOpen && (
        <div className="v6-mobile-menu">
          <div className="v6-container">
            {learnerNavLinks.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </Link>
            ))}
            <Link href="/v6/course/view" onClick={() => setMenuOpen(false)}>
              내 학습
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
