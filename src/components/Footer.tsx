import { footer } from "../content/site";
import { Reveal } from "./Reveal";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <Reveal className="footer-brand">
            <span className="brand-mark" aria-hidden="true">
              /apply
            </span>
            <p className="footer-tagline">{footer.tagline}</p>
          </Reveal>

          <Reveal delay={70}>
            <div>
              <h3 className="footer-h">链接</h3>
              <ul className="footer-list">
                {footer.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noreferrer noopener" : undefined}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div>
              <h3 className="footer-h">致谢</h3>
              <ul className="footer-list">
                {footer.credits.map((credit) => (
                  <li key={credit.label}>
                    <a href={credit.href} target="_blank" rel="noreferrer noopener">
                      {credit.label}
                    </a>
                  </li>
                ))}
                <li>
                  <span className="footer-license">许可证：{footer.license}</span>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>

        <div className="footer-bottom">
          <span>
            © {footer.credits[0].label} · {footer.license} 协议
          </span>
          <span>
            由{" "}
            <a href="https://viteplus.dev" target="_blank" rel="noreferrer noopener">
              Vite Plus
            </a>{" "}
            + React + Bun 构建
          </span>
        </div>

        <p className="footer-disclaimer">{footer.disclaimer}</p>
      </div>
    </footer>
  );
}
