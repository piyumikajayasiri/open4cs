function isInternalRoute(route: string): boolean {
  return route.startsWith("/") && !route.startsWith("//") && !route.includes("\\");
}

export function getBackFallback(pathname: string): string {
  if (pathname === "/") return "/";
  if (pathname === "/dashboard" || pathname === "/admin") {
    return pathname === "/admin" ? "/dashboard" : "/";
  }

  const evaluationHistoryMatch = pathname.match(/^\/evaluations\/([^/]+)\/(?:history|statement)$/);
  if (evaluationHistoryMatch) return `/evaluations/${evaluationHistoryMatch[1]}`;
  if (/^\/evaluations\/[^/]+$/.test(pathname)) return "/evaluations";

  if (/^\/reports\/[^/]+$/.test(pathname)) return "/reports";
  if (/^\/admin\/users\/[^/]+$/.test(pathname)) return "/admin/users";
  if (/^\/admin\/gemstones\/[^/]+\/edit$/.test(pathname)) {
    return pathname.replace(/\/edit$/, "");
  }
  if (/^\/admin\/gemstones\/[^/]+$/.test(pathname) || pathname === "/admin/gemstones/new") {
    return "/admin/gemstones";
  }
  if (/^\/admin\/reference-gemstones\/[^/]+\/edit$/.test(pathname)) {
    return pathname.replace(/\/edit$/, "");
  }
  if (/^\/admin\/reference-gemstones\/[^/]+$/.test(pathname) || pathname === "/admin/reference-gemstones/new") {
    return "/admin/reference-gemstones";
  }

  if (pathname.startsWith("/evaluate")) return "/dashboard";
  if (pathname.startsWith("/admin/")) return "/dashboard";
  if (/^\/(?:history|compare|settings|evaluations|reports|catalogue)$/.test(pathname)) {
    return "/dashboard";
  }

  const parent = pathname.slice(0, pathname.lastIndexOf("/"));
  return parent || "/";
}

export function resolveAppBack(
  history: readonly string[],
  currentPath: string,
): { destination: string; remainingHistory: string[] } {
  const stack = history.filter(isInternalRoute);
  const currentIndex = stack.lastIndexOf(currentPath);

  if (currentIndex === stack.length - 1) {
    stack.pop();
  } else if (currentIndex >= 0) {
    stack.splice(currentIndex);
  }

  const previous = stack.at(-1);
  if (previous && previous !== currentPath) {
    return { destination: previous, remainingHistory: stack };
  }

  return {
    destination: getBackFallback(currentPath),
    remainingHistory: [],
  };
}
