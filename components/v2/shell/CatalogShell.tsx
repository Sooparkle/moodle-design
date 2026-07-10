import { courseCategories } from "@/data/mock";

/* v2 셸 B — 카탈로그. basic과 골격(side+main)은 같지만, 표시 속성별 필터를
   본문 상단에 슬롯으로 받을 수 있도록 filters prop을 추가했다
   (docs/design_guideline_v2.md §4.1, Baymard 속성별 필터 원칙). */

export default function CatalogShell({
  title = "강좌신청",
  activeCategory = "전체보기",
  showChildren = false,
  filters,
  children,
}: {
  title?: string;
  activeCategory?: string;
  showChildren?: boolean;
  filters?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="wrap catalog-wrap">
      <aside className="catalog-side">
        <h2 className="side-title">{title}</h2>
        <nav>
          <ul className="side-menu">
            {courseCategories.map((cat) => (
              <li key={cat.name}>
                <a href="#" className={cat.name === activeCategory ? "active" : undefined}>
                  {cat.name}
                </a>
                {showChildren && cat.children && (
                  <ul>
                    {cat.children.map((child) => (
                      <li key={child} className="depth2">
                        <a href="#" className={child === "GMP" ? "active" : undefined}>
                          {child}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      <main className="catalog-main">
        {filters && <div className="v2-filter-bar">{filters}</div>}
        {children}
      </main>
    </div>
  );
}
