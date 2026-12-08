// Loaded synchronously in <head> so the saved theme applies before first
// paint (CSP script-src 'self' forbids doing this inline).
(() => {
  // Marker for progressive enhancement: scroll-reveal styles only apply
  // when JS runs, so content stays visible with scripts disabled.
  document.documentElement.classList.add("js");

  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (_) { /* storage blocked */ }
  const light = saved
    ? saved === "light"
    : window.matchMedia("(prefers-color-scheme: light)").matches;
  if (light) document.documentElement.classList.add("light-mode");
})();
