import { footerInfo } from "@/data/mock";

const footerLinks = [
  "서비스 이용약관",
  "개인정보 처리방침",
  "마케팅 활용 동의",
  "광고성 정보 수신 동의",
];

const socials = ["f", "T", "I", "Y", "N"];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-bar">
        <div className="wrap">
          <span className="footer-logo">
            tube<em>L</em>earn
          </span>
          <nav className="footer-links">
            {footerLinks.map((l) => (
              <a key={l} href="#">
                {l}
              </a>
            ))}
          </nav>
          <div className="footer-social">
            {socials.map((s) => (
              <a key={s} href="#" aria-label={`sns-${s}`}>
                <span className="social-circle">{s}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-info">
        <div className="wrap">
          <div className="footer-company">
            <p>
              <strong>{footerInfo.org}</strong>
            </p>
            {footerInfo.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <p className="copyright">{footerInfo.copyright}</p>
          </div>
          <div className="footer-cs">
            <p>
              <span className="cs-label">고객센터</span>
              <span className="cs-tel">{footerInfo.csTel}</span>
            </p>
            {footerInfo.csHours.map((h) => (
              <p key={h}>{h}</p>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
