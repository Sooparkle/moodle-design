"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const operatorNavLinks = [
  { href: "/v6/quiz/edit", label: "퀴즈 빌더" },
  { href: "/v6/question/edit", label: "질문은행" },
];

export function OperatorNav() {
  const pathname = usePathname();

  return (
    <nav className="v6-operator-nav" aria-label="운영 화면 전환">
      <div className="v6-container v6-operator-nav-row">
        {operatorNavLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`v6-operator-tab${pathname === link.href ? " active" : ""}`}
            aria-current={pathname === link.href ? "page" : undefined}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
