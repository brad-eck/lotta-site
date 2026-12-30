import { config } from "./config.ts";

export interface PageMeta {
  title: string;
  description: string;
  /** Public path, such as "/spend". Omit it for pages with no fixed URL. */
  path?: string;
  /** Ask search engines not to list the page. */
  noindex?: boolean;
  /** Use the full page width. Other pages get a narrow reading column. */
  landing?: boolean;
}

export function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

const values: Record<string, string> = {
  name: config.app.name,
  Name: capitalize(config.app.name),
  kind: config.app.kind,
  tagline: config.app.tagline,
  status: config.app.status,
  priceMonthly: config.app.prices.monthly,
  priceYearly: config.app.prices.yearly,
  priceOnce: config.app.prices.once,
};

/** Replace {{key}} with a config value. An unknown key is an error. */
export function fill(template: string): string {
  return template.replace(/\{\{(.*?)\}\}/g, (_, key: string) => {
    const value = values[key.trim()];
    if (value === undefined) throw new Error(`Unknown template value: {{${key}}}`);
    return value;
  });
}

const email = escapeHtml(config.contactEmail);

/** HTML for {{contactLink}}: an email link, or empty until an address is set. */
export const contactLink = email
  ? `<a href="mailto:${email}">${email}</a>`
  : "";

/** Wrap page HTML in the shared layout. */
export function renderPage(meta: PageMeta, body: string): string {
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  const appName = escapeHtml(capitalize(config.app.name));
  const siteUrl = escapeHtml(config.siteUrl);
  const url = siteUrl && meta.path ? siteUrl + escapeHtml(meta.path) : "";
  const head = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    meta.noindex ? `<meta name="robots" content="noindex">` : "",
    url ? `<link rel="canonical" href="${url}">` : "",
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${appName}">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    siteUrl ? `<meta property="og:image" content="${siteUrl}/social.png">` : "",
    siteUrl ? `<meta property="og:image:alt" content="The app icon and the words: Nobody taught you how to manage money">` : "",
    url ? `<meta property="og:url" content="${url}">` : "",
    `<meta name="twitter:card" content="${siteUrl ? "summary_large_image" : "summary"}">`,
  ].filter(Boolean);

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
${head.join("\n")}
<link rel="icon" href="/favicon.png" type="image/png" sizes="48x48">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="stylesheet" href="/styles.css">
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header">
<div class="wrap">
<a class="site-name" href="/"><img src="/icon.png" alt="" width="40" height="40">${appName}</a>
<nav aria-label="Main">
<a href="/spend/privacy/">Privacy</a>
<a href="/spend/support/">Support</a>
<a class="button" href="/#how">How it works</a>
</nav>
</div>
</header>
<main id="main" class="wrap${meta.landing ? "" : " reading"}" tabindex="-1">
${body.trim()}
</main>
<footer class="site-footer">
<div class="wrap">
<div class="footer-about">
<img src="/icon.png" alt="" width="48" height="48">
<p>${appName} is ${escapeHtml(config.app.kind)}. ${escapeHtml(config.app.status)}.</p>
</div>
<nav aria-label="Footer">
<div>
<p>App</p>
<a href="/">The app</a>
<a href="/spend/support/">Support</a>${email ? `\n${contactLink}` : ""}
</div>
<div>
<p>Legal</p>
<a href="/spend/privacy/">Privacy</a>
<a href="/spend/terms/">Terms</a>
</div>
</nav>
</div>
</footer>
</body>
</html>
`;
}
