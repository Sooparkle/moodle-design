import { courseCategories } from "@/data/mock";

/* 셸 B — 카탈로그 셸 (강좌신청 목록/상세).
   #region-main-box .wrap (#side + main.sidelayout) 골격 재현. */

export default function CatalogShell({
  title = "강좌신청",
  activeCategory = "전체보기",
  showChildren = false,
  children,
}: {
  title?: string;
  activeCategory?: string;
  showChildren?: boolean;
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
      <main className="catalog-main">{children}</main>
    </div>
  );
}
