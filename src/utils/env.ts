/**
 * 环境探测工具。
 *
 * `matchMedia` 与 `IntersectionObserver` 在部分运行环境（服务端渲染、jsdom）中并不存在，
 * 这里统一做安全降级，避免组件在缺少这些 API 时抛错。
 */

/** 查询媒体查询是否命中；环境不支持时返回 false。 */
export function matchMediaSafe(query: string): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  try {
    return window.matchMedia(query).matches;
  } catch {
    return false;
  }
}

/** 用户是否要求减少动效。 */
export function prefersReducedMotion(): boolean {
  return matchMediaSafe("(prefers-reduced-motion: reduce)");
}

/** 当前环境是否支持 IntersectionObserver。 */
export function supportsIntersectionObserver(): boolean {
  return typeof IntersectionObserver !== "undefined";
}
