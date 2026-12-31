/** Calls fn now and again whenever the theme changes. Returns a cleanup function. */
export function onTheme(fn: (dark: boolean) => void) {
  const run = () => fn(document.documentElement.dataset.theme === "dark");
  const mo = new MutationObserver(run);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  run();
  return () => mo.disconnect();
}
