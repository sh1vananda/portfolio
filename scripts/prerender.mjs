import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const siteUrl = "https://sh1vananda.vercel.app/";
const socialImage = new URL("social-card.png", siteUrl).href;
const socialImageAlt = "Shivananda Reddy Kankanala, software engineer working in systems and AI";
const projectRoot = new URL("../", import.meta.url);
const output = new URL("dist/", projectRoot);

const vite = await createServer({
  root: fileURLToPath(projectRoot),
  configFile: false,
  appType: "custom",
  server: { middlewareMode: true, hmr: false, watch: null },
});

try {
  const { default: App } = await vite.ssrLoadModule("/App.tsx");
  const { resumeData } = await vite.ssrLoadModule("/resumeDataVariant.ts");
  const profile = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: siteUrl,
    inLanguage: "en",
    mainEntity: {
      "@type": "Person",
      "@id": `${siteUrl}#person`,
      name: resumeData.name,
      alternateName: "sh1vananda",
      url: siteUrl,
      description: resumeData.summary,
      sameAs: [resumeData.contact.github, resumeData.contact.linkedin],
    },
  };
  const metadata = [
    `<link rel="canonical" href="${siteUrl}" />`,
    `<meta property="og:url" content="${siteUrl}" />`,
    `<meta property="og:image" content="${socialImage}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="${socialImageAlt}" />`,
    `<meta name="twitter:image" content="${socialImage}" />`,
    `<meta name="twitter:image:alt" content="${socialImageAlt}" />`,
    `<script type="application/ld+json">${JSON.stringify(profile).replaceAll("<", "\\u003c")}</script>`,
  ].join("\n    ");

  const indexFile = new URL("index.html", output);
  const template = await readFile(indexFile, "utf8");
  const root = '<div id="root"></div>';
  if (!template.includes(root) || !template.includes("</head>")) {
    throw new Error("The build output is missing the portfolio HTML template.");
  }
  const page = template
    .replace("</head>", () => `  ${metadata}\n  </head>`)
    .replace(root, () => `<div id="root">${renderToString(createElement(App))}</div>`);

  await Promise.all([
    writeFile(indexFile, page),
    writeFile(new URL("robots.txt", output), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}sitemap.xml\n`),
    writeFile(new URL("sitemap.xml", output), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${siteUrl}</loc></url>
</urlset>
`),
  ]);
} finally {
  await vite.close();
}
