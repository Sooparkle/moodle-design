import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { lnbMenu } from "@/data/mock";

export default function Header({ homeHref = "/basic" }: { homeHref?: string }) {
  return (
    <header className="site-header">
      <div className="header-notice">
        <div className="wrap">
          <Link href="/" className="back-to-versions">
            <Icon name="chevronLeft" size={12} />
            버전 목록
          </Link>
          <span>
            오늘은 그만보기
            <Icon name="close" size={14} />
          </span>
        </div>
      </div>

      <div className="header-group">
        <div className="wrap">
          <Link href={homeHref} className="header-logo">
            tube<em>L</em>earn <small>4B</small>
          </Link>

          <div className="header-search">
            <form action="#">
              <input type="text" placeholder="과정 또는 교재 검색어 입력" />
              <button type="button" aria-label="검색">
                <Icon name="search" size={20} strokeWidth={2} />
              </button>
            </form>
          </div>

          <div className="header-shortcuts">
            <a href="#" className="header-shortcut" aria-label="알림">
              <Icon name="bell" size={22} />
              <span className="count">60</span>
            </a>
            <a href="#" className="header-shortcut" aria-label="장바구니">
              <Icon name="cart" size={22} />
              <span className="count">4</span>
            </a>
            <a href="#" className="header-shortcut" aria-label="교재">
              <Icon name="book" size={22} />
            </a>
            <a href="#" className="header-avatar" aria-label="내 계정">
              <span className="avatar-circle">
                <Icon name="user" size={18} />
              </span>
              <Icon name="chevronDown" size={14} />
            </a>
          </div>
        </div>
      </div>

      <nav className="header-lnb">
        <div className="wrap">
          <a href="#" className="lnb-category">
            <Icon name="grid" size={18} />
            강의 카테고리
            <Icon name="chevronDown" size={14} />
          </a>
          <span className="lnb-divider" />
          <div className="lnb-menu">
            <button className="lnb-arrow" aria-label="이전 메뉴">
              <Icon name="chevronLeft" size={14} />
            </button>
            <ul>
              {lnbMenu.map((m) => (
                <li key={m}>
                  <a href="#">{m}</a>
                </li>
              ))}
            </ul>
            <button className="lnb-arrow" aria-label="다음 메뉴">
              <Icon name="chevronRight" size={14} />
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
