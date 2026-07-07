import Icon from "@/components/ui/Icon";

/* 강좌/퀴즈 2차 내비 탭 (secondary-navigation 재현) */

export default function TabNav({
  tabs,
  active,
}: {
  tabs: string[];
  active: string;
}) {
  return (
    <nav className="course-tabs" aria-label="2차 메뉴">
      {tabs.map((tab) => (
        <a key={tab} href="#" className={tab === active ? "active" : undefined}>
          {tab}
          {tab === "더" && <Icon name="chevronDown" size={12} />}
        </a>
      ))}
    </nav>
  );
}
