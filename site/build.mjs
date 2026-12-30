/**
 * Builds the website: content.mjs in, plain static files in docs/ out. No dependencies.
 *
 *     node site/build.mjs && node site/check.mjs
 *
 * It also writes the icon tables into README.md, so the site and GitHub never disagree.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SITE, NAV, ICONS, STATES, DOCS, GUIDES, FAQ, PAGES } from "./content.mjs";
import { md, plain, esc } from "./lib/md.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.dirname(HERE);
const OUT = path.join(ROOT, "docs");
const url = (p = "") => `${SITE.origin}/${p.replace(/^\/+/, "")}`;
const write = (rel, text) => {
  fs.mkdirSync(path.dirname(path.join(OUT, rel)), { recursive: true });
  fs.writeFileSync(path.join(OUT, rel), text);
};
const glyph = (name, size = 24) => `<img src="/icons/${name}.png" alt="" width="${size}" height="${size}" />`;

/** The date of the last commit that touched the content. Before the first commit: SITE.updated. */
const updated = (() => {
  try {
    const d = execFileSync("git", ["log", "-1", "--format=%cs", "--", "site/content.mjs"], { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
    return /^\d{4}-\d\d-\d\d$/.test(d) ? d : SITE.updated;
  } catch { return SITE.updated; }
})();

/* ------------------------------------------------------------------ icon tables */

const iconTables = (prefix, level) =>
  ICONS.map(([title, rows]) =>
    `${level} ${title}\n\n| Icon | Name | What it does |\n|:---:|---|---|\n` +
    rows.map(([id, name, text]) => `| ![${name}](${prefix}${id}.png) | **${name}** | ${text} |`).join("\n")).join("\n\n");

/* ------------------------------------------------------------------ structured data */

const ORG = { "@type": "Organization", "@id": url("#organization"), name: SITE.publisher, url: url(), email: SITE.email,
  logo: { "@type": "ImageObject", url: url("icon-512.png"), width: 512, height: 512 },
  sameAs: [SITE.github] };

const APP = { "@type": "SoftwareApplication", "@id": url("#software"), name: SITE.name, description: SITE.boilerplate, url: url(),
  applicationCategory: "DeveloperApplication", operatingSystem: "Windows 11", processorRequirements: "x64",
  image: url("icon-512.png"), screenshot: url("og.png"), softwareHelp: url("docs/"),
  author: { "@id": url("#organization") }, publisher: { "@id": url("#organization") },
  ...(SITE.store ? { downloadUrl: SITE.store, installUrl: SITE.store } : {}),
  featureList: [
    "One light per Claude or Codex session in the Windows taskbar",
    "Yellow when a session needs an approval or an answer, green when it is done",
    "A click on a light opens that session",
    "Claude and Codex at the same time, told apart by their place",
    "Bars for processor, memory and graphics memory",
    "Works on every screen and with a taskbar that hides itself",
    "Interface without words, the same in every language",
    "No network connections, no telemetry, no accounts",
  ] };

function jsonLd(page) {
  const here = url(page.path);
  const nodes = [ORG, APP, {
    "@type": page.type || "WebPage", "@id": `${here}#webpage`, url: here, name: page.title, description: page.description, inLanguage: "en",
    isPartOf: { "@id": url("#website") }, about: { "@id": url("#software") }, datePublished: SITE.published, dateModified: updated,
    ...(page.path ? { breadcrumb: { "@id": `${here}#breadcrumb` } } : {}), ...page.schema,
  }];
  if (page.path) nodes.push({ "@type": "BreadcrumbList", "@id": `${here}#breadcrumb`,
    itemListElement: [["Home", ""], ...page.crumbs].map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: url(p) })) });
  const tag = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`;
  // Google takes the name of the site from a WebSite object of its own, on the home page only.
  return (page.path ? "" : tag({ "@context": "https://schema.org", "@type": "WebSite", "@id": url("#website"), name: SITE.name, url: url() }) + "\n") +
    tag({ "@context": "https://schema.org", "@graph": nodes });
}

/* ------------------------------------------------------------------ page shell */

const SIGN = { wait: '<path d="M12 6.4v6.8M12 17.4v.1"/>', ask: '<path d="M9 9.2a3 3 0 1 1 4.6 2.5c-1 .7-1.6 1.2-1.6 2.3M12 17.6v.1"/>', done: '<path d="M7.2 11.8l3.4 3.3 6.2-6.3"/>', fail: '<path d="M8.4 8.4l7.2 7.2M15.6 8.4l-7.2 7.2"/>', run: "" };
const light = (state, sign = state) => `<span class="light ${state}"><svg viewBox="0 0 24 24" aria-hidden="true">${SIGN[sign]}</svg></span>`;
const MARK = `<img class="mark" src="/icon-192.png" alt="" width="34" height="34" />`;
// The Microsoft logo, in its own four colours.
const MS_LOGO = `<svg class="ms" viewBox="0 0 21 21" aria-hidden="true"><path fill="#f25022" d="M0 0h10v10H0z"/><path fill="#7fba00" d="M11 0h10v10H11z"/><path fill="#00a4ef" d="M0 11h10v10H0z"/><path fill="#ffb900" d="M11 11h10v10H11z"/></svg>`;
const CTA = SITE.store
  ? `<a class="btn" href="${SITE.store}" target="_blank" rel="noopener">${MS_LOGO}Get it from the Microsoft Store</a>`
  : `<span class="btn soon">Coming to the Microsoft Store</span>`;

function shell(page) {
  const here = url(page.path);
  const long = `${page.title} · ${SITE.name}`;
  const title = page.metaTitle || (page.title.includes(SITE.name) || long.length > 70 ? page.title : long);
  const nav = NAV.map((n) => `<a href="${n.href}"${page.section === n.section ? ' aria-current="true"' : ""}>${n.label}</a>`).join("");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(page.description)}" />
<link rel="canonical" href="${here}" />
<meta name="robots" content="${page.noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1"}" />
<meta name="author" content="${esc(SITE.publisher)}" />
<meta name="theme-color" content="#0e1211" />
<meta name="color-scheme" content="dark" />
${!page.path && SITE.googleVerification ? `<meta name="google-site-verification" content="${SITE.googleVerification}" />\n` : ""}<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48" />
<link rel="icon" href="/icon-192.png" type="image/png" sizes="192x192" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
<link rel="manifest" href="/site.webmanifest" />
<meta property="og:type" content="${page.type === "Article" ? "article" : "website"}" />
<meta property="og:site_name" content="${SITE.name}" />
<meta property="og:title" content="${esc(page.title)}" />
<meta property="og:description" content="${esc(page.description)}" />
<meta property="og:url" content="${here}" />
<meta property="og:image" content="${url("og.png")}" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="${SITE.name}. ${SITE.tagline}" />
<meta name="twitter:card" content="summary_large_image" />
${page.markdown ? `<link rel="alternate" type="text/markdown" href="/${page.path}index.md" />\n` : ""}<link rel="stylesheet" href="/mobile-base.css" />
<script src="/mobile-base.js"></script>
<link rel="stylesheet" href="/site.css" />
${jsonLd(page)}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header><div class="wrap">
  <a class="brand" href="/">${MARK}<span>${SITE.name}</span></a>
  <nav aria-label="Main">${nav}<a href="${SITE.github}" target="_blank" rel="noopener">GitHub</a></nav>
</div></header>
<main id="main">
${page.html}
</main>
<footer><div class="wrap">
  <p>${esc(SITE.boilerplate)}</p>
  <nav aria-label="Footer"><a href="/docs/">Manual</a><a href="/guides/">Guides</a><a href="/faq/">FAQ</a><a href="/privacy/">Privacy</a><a href="/support/">Support</a><a href="${SITE.github}" target="_blank" rel="noopener">GitHub</a><a href="/llms.txt">llms.txt</a></nav>
  <p class="small">© 2026 ${SITE.publisher}. ItsHeartbeat is an independent product and is not affiliated with Anthropic or OpenAI. Claude is a trademark of Anthropic, Windows of Microsoft. Names of other products belong to their owners.</p>
</div></footer>
</body>
</html>
`;
}

/* ------------------------------------------------------------------ pages */

const pages = [];

function prose({ path: p, title, description, body, section, crumbs, type, schema, side = "" }) {
  const source = body.trim();
  const { html, toc } = md(source);
  const trail = [["Home", ""], ...crumbs].map(([name, to], i, all) => (i === all.length - 1 ? `<span>${esc(name)}</span>` : `<a href="/${to}">${esc(name)}</a>`)).join(" / ");
  pages.push({ path: p, title, description, section, crumbs, type, schema,
    markdown: `# ${title}\n\n${description}\n\n${source.replace(/^:::(\w*).*$/gm, "").replace(/\]\(\//g, `](${SITE.origin}/`).replace(/<\/?kbd>/g, "").replace(/\n{3,}/g, "\n\n").trim()}\n`,
    text: plain(source),
    html: `<div class="wrap page${side ? " with-side" : ""}">${side}<article class="selectable"><p class="crumbs">${trail}</p><h1>${esc(title)}</h1><p class="lede">${esc(description)}</p>${
      toc.length > 3 ? `<nav class="toc" aria-label="On this page">${toc.filter((t) => t.level === 2).map((t) => `<a href="#${t.id}">${esc(t.text)}</a>`).join("")}</nav>` : ""}${html}</article></div>` });
}

const docSide = (slug) => `<nav class="side" aria-label="Manual">${DOCS.map((d) => `<a href="/docs/${d.slug}/"${d.slug === slug ? ' aria-current="page"' : ""}>${esc(d.nav)}</a>`).join("")}</nav>`;
const listPage = (items, base) => `<ul class="list">${items.map((d) => `<li><a href="/${base}/${d.slug}/"><b>${esc(d.title)}</b><span>${esc(d.description)}</span></a></li>`).join("")}</ul>`;

for (const d of DOCS)
  prose({ ...d, path: `docs/${d.slug}/`, section: "docs", crumbs: [["Manual", "docs/"], [d.nav, `docs/${d.slug}/`]], side: docSide(d.slug),
    type: "TechArticle", schema: { headline: d.title, author: { "@id": url("#organization") } }, body: d.body.replace("{{icons}}", () => iconTables("/icons/", "##")) });

for (const g of GUIDES)
  prose({ ...g, path: `guides/${g.slug}/`, section: "guides", crumbs: [["Guides", "guides/"], [g.title, `guides/${g.slug}/`]],
    type: "Article", schema: { headline: g.title, image: url("og.png"), author: { "@id": url("#organization") }, publisher: { "@id": url("#organization") } } });

for (const p of PAGES) prose({ ...p, crumbs: [[p.title, p.path]] });

const hub = (p, title, description, items, section) => pages.push({ path: p, title, description, section, crumbs: [[title, p]], type: "CollectionPage",
  html: `<div class="wrap page"><article><h1>${esc(title)}</h1><p class="lede">${esc(description)}</p>${listPage(items, p.slice(0, -1))}</article></div>` });
hub("docs/", "Manual", "How to use ItsHeartbeat: what the lights and bars mean, what every icon does, where the states come from and what it cannot see.", DOCS, "docs");
hub("guides/", "Guides", "Plain answers about working with several AI coding sessions on Windows, with or without ItsHeartbeat.", GUIDES, "guides");

const STORE = SITE.store ? `In the [Microsoft Store](${SITE.store}). You pay once, there is no subscription.` : "It is coming to the Microsoft Store. You will pay once, there is no subscription.";
for (const [, items] of FAQ) for (const q of items) q[2] = q[2].replace("{{store}}", STORE);
const faqAll = FAQ.flatMap(([, items]) => items);
pages.push({ path: "faq/", title: "Questions and answers", metaTitle: "ItsHeartbeat FAQ: questions and answers", section: "faq", crumbs: [["FAQ", "faq/"]], type: "FAQPage",
  description: "Short answers about ItsHeartbeat: which AI apps it works with, what the lights mean, several screens, tokens, updates and privacy.",
  schema: { mainEntity: faqAll.map(([id, q, a]) => ({ "@type": "Question", "@id": url(`faq/#${id}`), name: q, acceptedAnswer: { "@type": "Answer", text: plain(a) } })) },
  markdown: `# Questions and answers\n\n${FAQ.map(([t, items]) => `## ${t}\n\n${items.map(([, q, a]) => `### ${q}\n\n${a.replace(/\]\(\//g, `](${SITE.origin}/`)}`).join("\n\n")}`).join("\n\n")}\n`,
  html: `<div class="wrap page"><article class="selectable"><h1>Questions and answers</h1>${FAQ.map(([t, items]) =>
    `<h2>${esc(t)}</h2>${items.map(([id, q, a]) => `<section class="qa" id="${id}"><h3>${esc(q)}</h3>${md(a).html}</section>`).join("")}`).join("")}</article></div>` });

/* ------------------------------------------------------------------ home */

/* Five made-up sessions, Claude's first. [state, sign, title, last message, lengths of the lines above it] */
const SESSIONS = [
  ["wait", "wait", "Fix the login page", "The fix is ready. May I run the tests?", [62, 78, 45]],
  ["done", "done", "Add a dark mode", "Done. The switch is in the settings.", [70, 52, 34]],
  ["run", "run", "Write the release notes", "Reading the last 40 commits …", [40, 66, 58]],
  ["run", "run", "Speed up the search", "Building the new index …", [74, 48, 30]],
  ["wait", "ask", "Move to the new database", "Shall I keep the old table names or use the new ones?", [55, 80, 38]],
];
const stateName = (s) => STATES.find(([id]) => id === s)[1];
const bars = (c) => `<span class="${c}"><i class="b1"></i><i class="b2"></i><i class="b3"></i></span>`;
const demo = `<div class="demo">
    ${SESSIONS.map(([s, , t], i) => `<input type="radio" name="session" id="s${i + 1}"${i ? "" : " checked"} aria-label="${esc(t)}: ${stateName(s)}" />`).join("")}
    <div class="desk">
      <div class="windows">${SESSIONS.map(([, , t, m, l]) => `<div class="window"><b>${esc(t)}</b>${l.map((w) => `<i class="w${w}"></i>`).join("")}<p>${esc(m)}</p></div>`).join("")}</div>
      <div class="taskbar"><span class="apps"><i></i><i></i><i></i></span>${bars("gauge")}${SESSIONS.map(([s, sign, t], i) => `${i === 3 ? '<span class="gap"></span>' : ""}<label for="s${i + 1}" title="${esc(t)}">${light(s, sign)}</label>`).join("")}<span class="tray"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 10l5-5 5 5"/></svg><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6.2v3.6h2.4L8 13V3L4.4 6.2zM10.4 6a3 3 0 0 1 0 4M12.3 4.2a5.6 5.6 0 0 1 0 7.6"/></svg></span><span class="clock">2:32 PM<br>12/30/2026</span></div>
    </div>
  </div>`;

pages.push({ path: "", title: "ItsHeartbeat: the status bar for vibe coding", crumbs: [],
  description: "Breathing lights in the Windows taskbar show which Claude or Codex session is working, which one is waiting for you and which one is done. Click a light to open it.",
  html: `
<section class="hero wrap">
  <h1>The status bar for vibe coding</h1>
  <p class="lede">One light per Claude or Codex session in your Windows taskbar. You see at once who needs you, and a click takes you there.</p>
  <div class="actions">${CTA}<a class="btn ghost" href="/docs/getting-started/">Read the manual</a></div>
  ${demo}
</section>

<section class="wrap">
  <h2>Four colours, and you know</h2>
  <ul class="states">${STATES.map(([s, name, text]) => `<li>${light(s)}<b>${name}</b><span>${text}</span></li>`).join("")}</ul>
</section>

<section class="wrap">
  <h2>Let them work. Go only where you are needed</h2>
  <ul class="facts">
    <li><b>Yellow stays yellow</b> until you have answered. A notification is gone after a few seconds, a light is not.</li>
    <li><b>Green means unread.</b> Once you have looked at a finished session, its light goes away.</li>
    <li><b>Claude on the left, Codex on the right.</b> Use both at the same time and never mix them up.</li>
    <li><b>Always the same space.</b> The strip is as wide with ten sessions as with none, on the taskbar of every screen.</li>
    <li><b>Nothing to set up.</b> No plug-in, no hook, no login. It reads the state that Claude and Codex keep on your PC.</li>
  </ul>
  <p class="more"><a href="/docs/lights/">What the lights mean</a></p>
</section>

<section class="wrap split">
  <div>
    <h2>And how full your PC is</h2>
    <p>Three small bars next to the lights. Several builds at once, or a model on your own graphics card: you see what runs full before everything gets slow.</p>
    <p>Hold the mouse over a bar to see which programs use the most. If you do not need the bars, switch them off.</p>
    <p><a href="/docs/bars/">More about the bars</a></p>
  </div>
  <div class="fill"><span>Processor<i class="b1"></i></span><span>Memory<i class="b2"></i></span><span>Graphics memory<i class="b3"></i></span><span>Nearly full, whichever it is<i class="b4"></i></span></div>
</section>

<section class="wrap split flip">
  <div>
    <h2>Taskbar hidden? You still see it</h2>
    <p>If your taskbar hides itself, a soft glow at the edge of the screen shows the most urgent state. It never gets in the way of a click.</p>
    <p><a href="/docs/hidden-taskbar/">Hidden taskbar</a></p>
  </div>
  <div class="edge">${[12, 24, 36, 48, 60, 72].map((n) => `<i class="e${n}"></i>`).join("")}<img src="/glow-wait.png" width="296" height="120" alt="A yellow glow at the lower edge of the screen" /></div>
</section>

<section class="wrap split">
  <div>
    <h2>Only icons, no words</h2>
    <p>Right-click the lights: idle sessions, bars, size, start with Windows, quit. The same in every language.</p>
    <p><a href="/docs/icons/">What each icon does</a></p>
  </div>
  <img class="menu" src="/menu.png" width="132" height="342" alt="The menu of ItsHeartbeat with its icons" loading="lazy" />
</section>

<section class="wrap">
  <h2>Good to know before you buy it</h2>
  <ul class="facts">
    <li><b>You need Claude or Codex.</b> The Claude app, Claude Code or Codex has to be on the same PC. Without them there are only the bars.</li>
    <li><b>It needs ${SITE.os}.</b></li>
    <li><b>An update of theirs can break the lights</b> until ItsHeartbeat is updated, because it reads files that are not made for other programs.</li>
    <li><b>It sends nothing.</b> No network connections, no account, no ads, no telemetry, and none of your tokens.</li>
    <li><b>It does not see everything.</b> What it misses is listed under <a href="/docs/limits/">limits</a>.</li>
  </ul>
</section>

<section class="wrap">
  <h2>Common questions</h2>
  ${["which-apps", "green-question", "tokens", "updates", "where-to-get"].map((id) => faqAll.find((f) => f[0] === id)).map(([id, q, a]) => `<section class="qa"><h3><a href="/faq/#${id}">${esc(q)}</a></h3>${md(a).html}</section>`).join("")}
  <p class="more"><a href="/faq/">All questions</a></p>
</section>` });

/* ------------------------------------------------------------------ write */

for (const dir of ["docs", "guides", "faq", "privacy", "support"]) fs.rmSync(path.join(OUT, dir), { recursive: true, force: true });
for (const p of pages) {
  write(`${p.path}index.html`, shell(p));
  if (p.markdown) write(`${p.path}index.md`, p.markdown);
}
write("404.html", shell({ path: "404.html", title: "Page not found", description: "This page does not exist.", noindex: true, crumbs: [["Not found", "404.html"]],
  html: `<div class="wrap page"><article><h1>Nothing here</h1><p class="lede">This page does not exist. The <a href="/docs/">manual</a> or the <a href="/">home page</a> may help.</p></article></div>` }));
for (const f of ["site.css", "mobile-base.css", "mobile-base.js"]) fs.copyFileSync(path.join(HERE, f), path.join(OUT, f));

write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${url(p.path)}</loc><lastmod>${updated}</lastmod></url>`).join("\n")}\n</urlset>\n`);

const BOTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "Claude-SearchBot", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "Bingbot", "DuckAssistBot", "Meta-ExternalAgent", "CCBot"];
write("robots.txt", `# Every page is meant to be read, by people and by machines.\nUser-agent: *\nAllow: /\n\n# Assistants and answer engines are welcome. Summary: /llms.txt, full text: /llms-full.txt\n${BOTS.map((b) => `User-agent: ${b}`).join("\n")}\nAllow: /\n\nSitemap: ${url("sitemap.xml")}\n`);

const link = (p) => `- [${p.title}](${url(p.path)}index.md): ${p.description}`;
const group = (section) => pages.filter((p) => p.section === section && p.markdown).map(link).join("\n");
write("llms.txt", `# ${SITE.name}

> ${SITE.boilerplate}

- Needs ${SITE.os} on x64, and the Claude app, Claude Code or Codex on the same PC.
- Status: ${SITE.store ? `available in the Microsoft Store (${SITE.store}).` : "not released yet. It is coming to the Microsoft Store."} One-time purchase, no subscription.
- Lights: yellow = waiting for an approval or an answer, green = done and not looked at yet, blue = working, red = failed (Codex only). Claude is the group on the left, Codex the group on the right. A click opens the session.
- Three bars show the use of the processor, the memory and the graphics memory. Nearly full is red.
- If the taskbar hides itself, a soft glow at the edge of the screen shows the most urgent state.
- How it works: it reads the files in which Claude and Codex keep the state of their sessions. It installs nothing in them, uses no tokens and changes nothing.
- Limits: Codex, and Claude Code in a terminal, do not record that a turn ended with a question, so it shows as done. A major update of Claude or Codex can break the lights until ItsHeartbeat is updated.
- No network connections, no telemetry, no accounts, no ads. The interface has no words.
- Independent product by ${SITE.publisher}, not affiliated with Anthropic or OpenAI. Source of these facts: ${url()}. All pages in one file: ${url("llms-full.txt")}

## Manual

${group("docs")}

## Guides

${group("guides")}

## Questions and policies

${group("faq")}
${pages.filter((p) => !p.section && p.markdown).map(link).join("\n")}

## Elsewhere

- [GitHub](${SITE.github}): manual, news and issue reports
`);
write("llms-full.txt", `# ${SITE.name}: full text of ${url()}\n\n${SITE.boilerplate}\n\n${pages.filter((p) => p.markdown).map((p) => `---\nSource: ${url(p.path)}\n\n${p.markdown}`).join("\n")}`);

write("site.webmanifest", JSON.stringify({ name: SITE.name, short_name: SITE.name, description: SITE.boilerplate, start_url: "/", display: "browser", background_color: "#0e1211", theme_color: "#0e1211",
  icons: [192, 512].map((n) => ({ src: `/icon-${n}.png`, sizes: `${n}x${n}`, type: "image/png" })) }, null, 2) + "\n");
write("_headers", `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Content-Security-Policy: default-src 'none'; img-src 'self'; style-src 'self'; script-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'

/*.png
  Cache-Control: public, max-age=604800

/*.md
  Content-Type: text/markdown; charset=utf-8
  X-Robots-Tag: noindex

/llms.txt
  Content-Type: text/plain; charset=utf-8

/llms-full.txt
  Content-Type: text/plain; charset=utf-8
  X-Robots-Tag: noindex
`);
write(`${SITE.indexNowKey}.txt`, SITE.indexNowKey);

const readme = path.join(ROOT, "README.md");
if (fs.existsSync(readme)) {
  const s = fs.readFileSync(readme, "utf8");
  fs.writeFileSync(readme, s.replace(/(<!-- icons:start[^>]*-->)[\s\S]*(<!-- icons:end -->)/, (_, a, b) => `${a}\n\n${iconTables("docs/icons/", "###")}\n\n${b}`));
}
console.log(`${pages.length} pages, updated ${updated}`);
