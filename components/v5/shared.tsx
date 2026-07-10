import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { v5Pages, type V5PageKey, type V5Variant } from "@/data/v5";

const pathByKey: Record<V5PageKey, string> = {
  "course-list": "course/list",
  "course-info": "course/info",
  "course-view": "course/view",
  "quiz-view": "quiz/view",
  "quiz-edit": "quiz/edit",
  "question-edit": "question/edit",
};

export function v5Href(variant: V5Variant, key: V5PageKey) {
  return `/v5/${variant}/${pathByKey[key]}`;
}

export function V5TopNav({
  variant,
  active,
}: {
  variant?: V5Variant;
  active?: V5PageKey;
}) {
  return (
    <header className="v5-topbar">
      <Link href="/v5" className="v5-brand">
        <span>v5</span>
        UIUX 비교 실험
      </Link>
      <nav className="v5-page-nav" aria-label="v5 페이지 이동">
        {v5Pages.map((page) => (
          <Link
            key={page.key}
            href={variant ? v5Href(variant, page.key) : `/v5#${page.key}`}
            className={page.key === active ? "active" : undefined}
          >
            <span>{page.no}</span>
            {page.shortTitle}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function VariantSwitch({
  variant,
  pageKey,
}: {
  variant: V5Variant;
  pageKey: V5PageKey;
}) {
  return (
    <div className="v5-variant-switch" aria-label="v5 시안 전환">
      <Link
        href={v5Href("board", pageKey)}
        className={variant === "board" ? "active" : undefined}
      >
        <Icon name="grid" size={15} />
        업무 보드형
      </Link>
      <Link
        href={v5Href("console", pageKey)}
        className={variant === "console" ? "active" : undefined}
      >
        <Icon name="list" size={15} />
        콘솔형
      </Link>
    </div>
  );
}

export function PageIntro({
  variant,
  pageKey,
}: {
  variant: V5Variant;
  pageKey: V5PageKey;
}) {
  const page = v5Pages.find((item) => item.key === pageKey)!;
  return (
    <section className="v5-page-intro">
      <div>
        <p className="v5-eyebrow">
          {page.no} · {page.original}
        </p>
        <h1>{page.title}</h1>
        <p>{variant === "board" ? page.boardIdea : page.consoleIdea}</p>
      </div>
      <VariantSwitch variant={variant} pageKey={pageKey} />
    </section>
  );
}

export function StatusPill({
  tone = "neutral",
  children,
}: {
  tone?: "info" | "success" | "warning" | "danger" | "neutral";
  children: React.ReactNode;
}) {
  return <span className={`v5-pill ${tone}`}>{children}</span>;
}
