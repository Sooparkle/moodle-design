import { courseCategories } from "@/data/v4";

/* v4 셸 B — 카탈로그. 골격(aside+main)은 기존 셸 B와 같지만, 강조색을
   v4 로비 톤(brand-navy)으로 통일한다. course/list·course/info가
   공유하는 컨테이너. */

export default function V4CatalogShell({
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
    <div className="wrap catalog-wrap v4-catalog-wrap">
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
        {filters && <div className="v4-catalog-filter-bar">{filters}</div>}
        {children}
      </main>
    </div>
  );
}
