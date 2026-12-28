import { readdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const siteUrl = "https://sh1vananda.vercel.app/";
const socialImage = new URL("social-card.png", siteUrl).href;
const socialImageAlt = "Shivananda Reddy Kankanala, software engineer working in systems and AI";
const projectRoot = new URL("../", import.meta.url);
const output = new URL("dist/", projectRoot);

function addMetadata(template, url, structuredData) {
  const metadata = [
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${socialImage}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="${socialImageAlt}" />`,
    `<meta name="twitter:image" content="${socialImage}" />`,
    `<meta name="twitter:image:alt" content="${socialImageAlt}" />`,
  ];
  if (structuredData) {
    const json = JSON.stringify(structuredData).replaceAll("<", "\\u003c");
    metadata.push(`<script type="application/ld+json">${json}</script>`);
  }
  if (!template.includes("</head>")) {
    throw new Error(`Missing HTML head in ${url}.`);
  }
  return template.replace("</head>", () => `  ${metadata.join("\n    ")}\n  </head>`);
}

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
    "@type": "ProfilePage",
    "@id": `${siteUrl}#profile`,
    url: siteUrl,
    inLanguage: "en",
    isPartOf: { "@id": `${siteUrl}#website` },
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
  const website = {
    "@type": "WebSite",
    "@id": `${siteUrl}#website`,
    url: siteUrl,
    name: resumeData.name,
    alternateName: "sh1vananda",
    inLanguage: "en",
    publisher: { "@id": profile.mainEntity["@id"] },
  };

  const indexFile = new URL("index.html", output);
  const template = await readFile(indexFile, "utf8");
  const root = '<div id="root"></div>';
  if (!template.includes(root)) {
    throw new Error("The build output is missing the portfolio root element.");
  }
  const page = addMetadata(template, siteUrl, {
    "@context": "https://schema.org",
    "@graph": [website, profile],
  })
    .replace(root, () => `<div id="root">${renderToString(createElement(App))}</div>`);

  const projects = new URL("projects/", output);
  const projectPages = (await readdir(projects)).filter((file) => /^[a-z0-9-]+\.html$/.test(file)).sort();
  const projectUrls = await Promise.all(projectPages.map(async (file) => {
    const url = new URL(`projects/${file.slice(0, -5)}`, siteUrl).href;
    const projectFile = new URL(file, projects);
    const projectHtml = await readFile(projectFile, "utf8");
    await writeFile(projectFile, addMetadata(projectHtml, url));
    return url;
  }));
  const sitemapEntries = [siteUrl, ...projectUrls].map((url) => `  <url><loc>${url}</loc></url>`).join("\n");

  await Promise.all([
    writeFile(indexFile, page),
    writeFile(new URL("robots.txt", output), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}sitemap.xml\n`),
    writeFile(new URL("sitemap.xml", output), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries}
</urlset>
`),
  ]);
} finally {
  await vite.close();
}
