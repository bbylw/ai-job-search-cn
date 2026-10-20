import { trustStrip } from "../content/site";

/**
 * 首屏正下方的事实条。
 * 刻意放在首屏之外：首屏的文字预算要留给价值主张本身。
 */
export function TrustStrip() {
  return (
    <div className="trust-strip">
      <div className="container trust-strip-inner">
        {trustStrip.map((item) => (
          <span key={item} className="trust-item">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
