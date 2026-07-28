export function ThemeScript() {
  const script = `
    (function() {
      try {
        var stored = localStorage.getItem('compass-store');
        if (!stored) {
          var legacy = localStorage.getItem('nexus-store');
          if (legacy) {
            localStorage.setItem('compass-store', legacy);
            localStorage.removeItem('nexus-store');
            stored = legacy;
          }
        }
        if (stored) {
          var parsed = JSON.parse(stored);
          var theme = parsed.state && parsed.state.theme;
          if (theme) document.documentElement.setAttribute('data-theme', theme);
        } else {
          document.documentElement.setAttribute('data-theme', 'light');
        }
      } catch (e) {
        document.documentElement.setAttribute('data-theme', 'light');
      }
    })();
  `;
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
