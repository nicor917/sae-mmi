import { ScrollViewStyleReset } from 'expo-router/html';

export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
        <meta name="theme-color" content="#f5f5f4" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#0c0a09" media="(prefers-color-scheme: dark)" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,500&family=IBM+Plex+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <ScrollViewStyleReset />
        <style dangerouslySetInnerHTML={{ __html: globalStyles }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

const globalStyles = `
:root {
  color-scheme: light dark;
  --ink: #0a0a0a;
  --paper: #f0f0ee;
  --surface: #fafaf9;
  --accent: #059669;
  --accent-soft: rgba(5, 150, 105, 0.14);
  --muted: #78716c;
  --radius: 14px;
  --font-sans: "DM Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, monospace;
}

@media (prefers-color-scheme: dark) {
  :root {
    --ink: #fafaf9;
    --paper: #0c0a09;
    --surface: #1c1917;
    --accent: #34d399;
    --accent-soft: rgba(52, 211, 153, 0.14);
    --muted: #a8a29e;
  }
}

html {
  -webkit-text-size-adjust: 100%;
  scroll-behavior: smooth;
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
}

body {
  margin: 0;
  min-height: 100dvh;
  font-family: var(--font-sans);
  font-optical-sizing: auto;
  font-size: 16px;
  line-height: 1.5;
  letter-spacing: -0.01em;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
  background-color: var(--paper);
  background-image:
    radial-gradient(ellipse 120% 80% at 100% -20%, rgba(5, 150, 105, 0.07), transparent 50%),
    radial-gradient(ellipse 80% 60% at 0% 100%, rgba(217, 119, 6, 0.05), transparent 45%);
  color: var(--ink);
}

@media (prefers-color-scheme: dark) {
  body {
    background-image:
      radial-gradient(ellipse 100% 70% at 100% 0%, rgba(52, 211, 153, 0.06), transparent 55%),
      radial-gradient(ellipse 80% 50% at 0% 100%, rgba(251, 191, 36, 0.04), transparent 50%);
  }
}

body::before {
  content: "";
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  z-index: 10000;
  pointer-events: none;
  background: linear-gradient(
    90deg,
    #059669 0%,
    #0d9488 22%,
    #d97706 50%,
    #0891b2 78%,
    #059669 100%
  );
  opacity: 0.95;
}

@media (prefers-color-scheme: dark) {
  body::before {
    background: linear-gradient(
      90deg,
      #34d399 0%,
      #2dd4bf 25%,
      #fbbf24 52%,
      #22d3ee 78%,
      #34d399 100%
    );
    opacity: 0.85;
  }
}

::selection {
  background-color: var(--accent-soft);
  color: inherit;
}

a {
  color: inherit;
  text-decoration: none;
}

a:focus-visible,
button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

* {
  box-sizing: border-box;
}

*::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}
*::-webkit-scrollbar-track {
  background: transparent;
}
*::-webkit-scrollbar-thumb {
  background: rgba(120, 113, 108, 0.38);
  border-radius: 999px;
  border: 2px solid var(--paper);
}
@media (prefers-color-scheme: dark) {
  *::-webkit-scrollbar-thumb {
    background: rgba(168, 162, 158, 0.35);
  }
}
*::-webkit-scrollbar-thumb:hover {
  background: rgba(120, 113, 108, 0.55);
}
@media (prefers-color-scheme: dark) {
  *::-webkit-scrollbar-thumb:hover {
    background: rgba(168, 162, 158, 0.5);
  }
}

@media (pointer: fine) {
  button, [role="button"], a {
    cursor: default;
  }
}
`;
