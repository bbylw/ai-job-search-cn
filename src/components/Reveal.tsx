import { useEffect, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";
import { prefersReducedMotion, supportsIntersectionObserver } from "../utils/env";

type RevealProps = {
  children: ReactNode;
  /** 附加在包裹元素上的类名，用于让它直接充当网格 / 弹性布局的子项。 */
  className?: string;
  /** 进场延迟（毫秒）。 */
  delay?: number;
};

/**
 * 滚动进场包装器：元素进入视口后加上 `is-visible`，
 * 由 CSS 完成位移与淡入。尊重 prefers-reduced-motion。
 */
export function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion() || !supportsIntersectionObserver()) {
      el.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add("is-visible");
            observer.unobserve(el);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${className}`.trim()}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
