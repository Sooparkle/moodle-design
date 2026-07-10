import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { OperatorNav } from "@/components/v6/OperatorNav";

export function V6OperatorShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="v6-shell v6-operator-shell">
      <header className="v6-operator-strip">
        <div className="v6-container v6-operator-strip-row">
          <Link href="/v6" className="v6-brand">
            <span className="v6-brand-mark">tL</span>
            tubeLearn
          </Link>
          <Link href="/v6/course/list" className="v6-operator-back">
            <Icon name="chevronLeft" size={16} />
            학습자 화면으로
          </Link>
        </div>
      </header>
      <OperatorNav />
      {children}
    </div>
  );
}
