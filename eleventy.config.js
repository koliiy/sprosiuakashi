const MarkdownIt = require("markdown-it");

const md = new MarkdownIt({
  html: true,
  breaks: false,
  linkify: false,
  typographer: false
});

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function stripMd(str) {
  return String(str || "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function tgUrl(prefill, handle = "sprosiuakashi") {
  const base = `https://t.me/${handle}`;
  if (!prefill) return base;
  return `${base}?text=${encodeURIComponent(prefill)}`;
}

// Split markdown-it output into top-level HTML blocks cleanly
function splitTopLevelBlocks(html) {
  const blocks = [];
  let i = 0;
  const len = html.length;
  const blockTags = new Set(["h1", "h2", "h3", "h4", "h5", "h6", "p", "ul", "ol", "blockquote", "table", "div", "section", "pre", "figure"]);

  while (i < len) {
    while (i < len && /\s/.test(html[i])) i++;
    if (i >= len) break;

    if (html.startsWith("<!--", i)) {
      const end = html.indexOf("-->", i);
      const closeIdx = end === -1 ? len : end + 3;
      blocks.push(html.slice(i, closeIdx));
      i = closeIdx;
      continue;
    }

    if (html[i] === "<") {
      const tagMatch = html.slice(i).match(/^<([a-zA-Z0-9]+)(?=[\s>/])/);
      if (tagMatch) {
        const tag = tagMatch[1].toLowerCase();
        if (tag === "hr") {
          const end = html.indexOf(">", i);
          blocks.push(html.slice(i, end + 1));
          i = end + 1;
          continue;
        }
        if (blockTags.has(tag)) {
          let depth = 0;
          const tagRe = new RegExp(`<\\/?${tag}\\b[^>]*>`, "gi");
          tagRe.lastIndex = i;
          let tm;
          let endPos = len;
          while ((tm = tagRe.exec(html)) !== null) {
            if (tm[0].startsWith("</")) depth--;
            else if (!tm[0].endsWith("/>")) depth++;
            if (depth === 0) {
              endPos = tm.index + tm[0].length;
              break;
            }
          }
          blocks.push(html.slice(i, endPos));
          i = endPos;
          continue;
        }
      }
    }

    const nextTag = html.indexOf("<", i + 1);
    const endPos = nextTag === -1 ? len : nextTag;
    const textChunk = html.slice(i, endPos).trim();
    if (textChunk) blocks.push(textChunk);
    i = endPos;
  }
  return blocks;
}

function renderPrayerBoxes(prayers) {
  if (!Array.isArray(prayers) || !prayers.length) return "";
  return prayers.map((p, idx) => {
    const extraCls = idx > 0 ? " mt-24" : "";
    const noteHtml = p.note ? `\n        <p class="prayer-note">${md.renderInline(p.note)}</p>` : "";
    return `<div class="prayer-box${extraCls}" id="${escapeHtml(p.id)}">
        <h3>${escapeHtml(p.title)}</h3>${noteHtml}
        <div class="prayer-text" id="${escapeHtml(p.textId)}">${escapeHtml(p.text)}</div>
        <button type="button" class="copy-btn" data-copy-target="${escapeHtml(p.textId)}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z" /></svg>
          <span>${escapeHtml(p.buttonLabel)}</span>
        </button>
      </div>`;
  }).join("\n\n");
}

function renderScreenshots(shots) {
  if (!Array.isArray(shots) || !shots.length) return "";
  const cards = shots.map(s => `<div class="tg-review-img">
        <img src="${escapeHtml(s.image)}" alt="${escapeHtml(s.alt)}" loading="lazy" decoding="async" width="${s.width || 600}" height="${s.height || 450}">
      </div>`).join("\n      ");
  return `<div class="tg-reviews-grid">\n      ${cards}\n    </div>`;
}

function renderCallout(c) {
  if (!c) return "";
  const eyebrow = c.eyebrow ? `<div class="inline-callout-eyebrow">${escapeHtml(c.eyebrow)}</div>\n      ` : "";
  const title = c.title ? `<div class="inline-callout-title">${escapeHtml(c.title)}</div>\n      ` : "";
  const text = c.text ? `<p>${md.renderInline(c.text)}</p>\n      ` : "";
  const link = c.linkUrl && c.linkText
    ? `<div class="inline-callout-actions"><a href="${escapeHtml(c.linkUrl)}"${c.linkUrl.startsWith("http") ? ' target="_blank" rel="noopener noreferrer"' : ""} class="inline-callout-link">${escapeHtml(c.linkText)}</a></div>`
    : "";
  return `<div class="inline-callout">\n      ${eyebrow}${title}${text}${link}\n    </div>`;
}

function enhanceArticleHtml(rawHtml, data = {}) {
  const blocks = splitTopLevelBlocks(rawHtml || "");

  // First pass: transform individual blocks
  const transformed = blocks.map(block => {
    const trimmed = block.trim();

    // Placeholders
    if (/^<p>\s*\[PRAYERS\]\s*<\/p>$/i.test(trimmed)) {
      return renderPrayerBoxes(data.prayers);
    }
    if (/^<p>\s*\[SCREENSHOTS\]\s*<\/p>$/i.test(trimmed)) {
      return renderScreenshots(data.reviewScreenshots);
    }
    const calloutM = trimmed.match(/^<p>\s*\[CALLOUT(?::(\d+))?\]\s*<\/p>$/i);
    if (calloutM) {
      const idx = calloutM[1] ? parseInt(calloutM[1], 10) - 1 : 0;
      return renderCallout((data.callouts || [])[idx]);
    }

    // Lists
    if (/^<ul>/.test(trimmed)) {
      return trimmed.replace(/^<ul>/, '<ul class="list-styled">');
    }

    // Tables
    if (/^<table>/.test(trimmed)) {
      const tbl = trimmed.replace(/^<table>/, '<table class="comparison-table">');
      return `<div class="table-wrap" tabindex="0" role="region">\n        ${tbl}\n      </div>`;
    }

    // Blockquotes -> policy-requisites / highlight-box / definition-card
    if (/^<blockquote>/.test(trimmed)) {
      const inner = trimmed.replace(/^<blockquote>\s*/, "").replace(/\s*<\/blockquote>$/, "");
      if (data.isPolicy) {
        return `<div class="policy-requisites">\n        ${inner}\n      </div>`;
      }
      const plain = inner.replace(/<[^>]+>/g, "").trim();
      if (plain.startsWith("«")) {
        return `<div class="highlight-box">\n        ${inner}\n      </div>`;
      }
      return `<div class="definition-card">\n        ${inner}\n      </div>`;
    }

    return trimmed;
  }).filter(Boolean);

  // Second pass: group h4+h3 cards and good-bad grids
  const out = [];
  let i = 0;
  while (i < transformed.length) {
    const cur = transformed[i];
    const next = transformed[i + 1] || "";

    // Check good-bad grid: <h3>✓|✦ ...</h3> + <ul> + <h3>✕ ...</h3> + <ul>
    const h3Good = cur.match(/^<h3>([✓✦][\s\S]*?)<\/h3>$/);
    const ulGood = next.match(/^<ul[^>]*>([\s\S]*?)<\/ul>$/);
    const h3Bad = (transformed[i + 2] || "").match(/^<h3>(✕[\s\S]*?)<\/h3>$/);
    const ulBad = (transformed[i + 3] || "").match(/^<ul[^>]*>([\s\S]*?)<\/ul>$/);
    if (h3Good && ulGood && h3Bad && ulBad) {
      out.push(`<div class="good-bad-grid">
        <div class="gb-card good">
          <h3>${h3Good[1]}</h3>
          <ul class="gb-list">${ulGood[1]}</ul>
        </div>
        <div class="gb-card bad">
          <h3>${h3Bad[1]}</h3>
          <ul class="gb-list">${ulBad[1]}</ul>
        </div>
      </div>`);
      i += 4;
      continue;
    }

    // Check step-card / book-card: <h4>Eyebrow</h4> + <h3>Title</h3> + body blocks
    const h4Match = cur.match(/^<h4>([\s\S]*?)<\/h4>$/);
    const h3Match = next.match(/^<h3>([\s\S]*?)<\/h3>$/);
    if (h4Match && h3Match) {
      const eyebrow = h4Match[1].trim();
      const title = h3Match[1].trim();
      const isBook = /^Книга/i.test(eyebrow.replace(/<[^>]+>/g, ""));
      const cardParts = [];
      let j = i + 2;
      while (j < transformed.length) {
        const b = transformed[j];
        if (/^<h[234]>/.test(b) || /^<div class="(?:definition-card|highlight-box|inline-callout|tg-reviews-grid|prayer-box|good-bad-grid)/.test(b)) {
          break;
        }
        cardParts.push(b);
        j++;
      }

      if (isBook && cardParts.length && /^<p><em>Автор:/.test(cardParts[0])) {
        const authorInner = cardParts[0].replace(/^<p><em>([\s\S]*?)<\/em><\/p>$/, "$1");
        cardParts[0] = `<div class="book-author">${authorInner}</div>`;
        out.push(`<div class="book-card">\n        <span class="book-num">${eyebrow}</span>\n        <h3>${title}</h3>\n        ${cardParts.join("\n        ")}\n      </div>`);
      } else {
        out.push(`<div class="step-card">\n        <span class="step-num">${eyebrow}</span>\n        <h3>${title}</h3>\n        ${cardParts.join("\n        ")}\n      </div>`);
      }
      i = j;
      continue;
    }

    out.push(cur);
    i++;
  }

  return out.join("\n\n");
}

function buildFaqSchema(faq) {
  if (!Array.isArray(faq) || !faq.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(item => ({
      "@type": "Question",
      name: stripMd(item.question),
      acceptedAnswer: {
        "@type": "Answer",
        text: stripMd(item.answer)
      }
    }))
  };
}

function buildArticleSchemas(data, site, pageUrl) {
  const fullUrl = `${site.siteUrl}${pageUrl}`;
  const schemas = [];

  if (data.isPolicy) {
    schemas.push({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          name: data.seoTitle,
          description: data.seoDescription,
          url: fullUrl,
          inLanguage: "ru"
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Главная", item: `${site.siteUrl}/` },
            { "@type": "ListItem", position: 2, name: data.breadcrumbTitle, item: fullUrl }
          ]
        }
      ]
    });
    return schemas;
  }

  const articleObj = {
    "@context": "https://schema.org",
    "@type": "Article",
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [".geo-summary"]
    },
    headline: data.seoTitle,
    description: data.seoDescription,
    image: [`${site.siteUrl}/og-cover.jpg`, `${site.siteUrl}/i.webp`],
    datePublished: data.datePublished || "2025-02-15",
    dateModified: data.dateModified || "2026-12-09",
    author: {
      "@type": "Person",
      "@id": `${site.siteUrl}/#elena`,
      name: site.authorName,
      url: `${site.siteUrl}/`
    },
    publisher: {
      "@type": "Organization",
      "@id": `${site.siteUrl}/#organization`,
      name: site.brandName,
      logo: {
        "@type": "ImageObject",
        url: `${site.siteUrl}/android-chrome-512x512.png`,
        width: 512,
        height: 512
      }
    },
    mainEntityOfPage: fullUrl
  };

  const breadcrumbObj = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Главная", item: `${site.siteUrl}/` },
      { "@type": "ListItem", position: 2, name: data.breadcrumbTitle || data.seoTitle, item: fullUrl }
    ]
  };

  const faqObj = buildFaqSchema(data.faq);

  if (data.schemaPreset === "reviews") {
    const graph = [
      {
        "@type": "CollectionPage",
        "@id": `${fullUrl}#collection`,
        url: fullUrl,
        name: data.seoTitle,
        inLanguage: "ru"
      },
      (() => { const c = { ...articleObj }; delete c["@context"]; return c; })(),
      {
        "@type": "Service",
        name: "Чтение Хроник Акаши и системные расстановки онлайн",
        image: `${site.siteUrl}/i.webp`,
        description: "Чтение Хроник Акаши и системные расстановки онлайн с проводником Еленой. Индивидуальные сессии по предназначению, деньгам и отношениям.",
        serviceType: "Онлайн-консультация",
        provider: { "@id": `${site.siteUrl}/#elena` },
        areaServed: "Worldwide"
      }
    ];
    if (faqObj) {
      const f = { ...faqObj };
      delete f["@context"];
      graph.push(f);
    }
    const b = { ...breadcrumbObj };
    delete b["@context"];
    graph.push(b);
    schemas.push({ "@context": "https://schema.org", "@graph": graph });
    return schemas;
  }

  schemas.push(articleObj);

  if (data.schemaPreset === "calculator") {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Онлайн-калькулятор Хроник Акаши по дате рождения",
      url: fullUrl,
      applicationCategory: "LifestyleApplication",
      operatingSystem: "Web",
      inLanguage: "ru",
      description: "Бесплатный онлайн-расчёт стартового Аркана и кода Души по дате рождения (22 архетипа) + 3-шаговый диагностический тест.",
      offers: { "@type": "Offer", price: "0", priceCurrency: "RUB" }
    });
  }

  if (data.schemaPreset === "pricing") {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Чтение Хроник Акаши и системные расстановки онлайн",
      provider: { "@type": "Person", name: site.authorName },
      areaServed: "Worldwide",
      offers: {
        "@type": "Offer",
        name: "Первая диагностическая сессия (15–20 минут)",
        price: "0",
        priceCurrency: "RUB",
        availability: "https://schema.org/InStock"
      }
    });
  }

  if (faqObj) schemas.push(faqObj);
  schemas.push(breadcrumbObj);
  return schemas;
}

function buildHomeSchema(home, site) {
  const faqObj = buildFaqSchema(home.faq.items);
  delete faqObj["@context"];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.siteUrl}/#website`,
        url: `${site.siteUrl}/`,
        name: site.brandName,
        description: home.seo.serviceDescription,
        publisher: { "@id": `${site.siteUrl}/#organization` },
        inLanguage: "ru"
      },
      {
        "@type": "Organization",
        "@id": `${site.siteUrl}/#organization`,
        name: site.brandName,
        url: `${site.siteUrl}/`,
        logo: {
          "@type": "ImageObject",
          url: `${site.siteUrl}/android-chrome-512x512.png`,
          width: 512,
          height: 512
        },
        sameAs: [`https://t.me/${site.telegramHandle}`]
      },
      {
        "@type": "Person",
        "@id": `${site.siteUrl}/#elena`,
        name: site.authorName,
        jobTitle: site.authorJobTitle,
        url: `${site.siteUrl}/`,
        image: `${site.siteUrl}/i.webp`,
        sameAs: [`https://t.me/${site.telegramHandle}`]
      },
      {
        "@type": "Service",
        "@id": `${site.siteUrl}/#service`,
        name: `${site.brandName} — ${home.seo.serviceName}`,
        serviceType: home.seo.serviceName,
        url: `${site.siteUrl}/`,
        image: `${site.siteUrl}/i.webp`,
        provider: { "@id": `${site.siteUrl}/#elena` },
        description: home.seo.serviceDescription,
        areaServed: "Worldwide",
        availableLanguage: ["Russian"],
        offers: {
          "@type": "Offer",
          name: "Первичная диагностика (15–20 минут)",
          price: "0",
          priceCurrency: "RUB",
          availability: "https://schema.org/OnlineOnly",
          url: `${site.siteUrl}/`
        }
      },
      faqObj
    ]
  };
}

module.exports = function (eleventyConfig) {
  eleventyConfig.setLibrary("md", md);
  eleventyConfig.ignores.add("src/public/**");
  eleventyConfig.addPassthroughCopy({ "src/public": "/" });

  eleventyConfig.addCollection("knowledgeBase", (api) => {
    return api.getFilteredByTag("knowledgeBase").sort((a, b) => {
      return (a.data.cardOrder || 999) - (b.data.cardOrder || 999);
    });
  });

  eleventyConfig.addCollection("footerTopics", (api) => {
    return api.getFilteredByTag("knowledgeBase")
      .filter(item => item.data.footerGroup === "topics")
      .sort((a, b) => (a.data.footerOrder || 999) - (b.data.footerOrder || 999));
  });

  eleventyConfig.addCollection("footerPractice", (api) => {
    return api.getFilteredByTag("knowledgeBase")
      .filter(item => item.data.footerGroup === "practice")
      .sort((a, b) => (a.data.footerOrder || 999) - (b.data.footerOrder || 999));
  });

  eleventyConfig.addFilter("markdown", (str) => md.render(str || ""));
  eleventyConfig.addFilter("inlineMd", (str) => md.renderInline(str || ""));
  eleventyConfig.addFilter("renderHighlight", (str) => {
    return md.renderInline(str || "").replace(/<strong>([\s\S]*?)<\/strong>/g, '<span class="hl">$1</span>');
  });
  eleventyConfig.addFilter("enhanceArticleHtml", enhanceArticleHtml);
  eleventyConfig.addFilter("jsonLd", (obj) => JSON.stringify(obj, null, 2).replace(/<\//g, "<\\/"));
  eleventyConfig.addFilter("tgUrl", tgUrl);
  eleventyConfig.addFilter("urlEncode", (str) => encodeURIComponent(str || ""));
  eleventyConfig.addFilter("stripHtml", (str) => String(str || "").replace(/<[^>]+>/g, "").trim());
  eleventyConfig.addFilter("stripMd", stripMd);
  eleventyConfig.addFilter("countByCategory", (items, cat) => {
    return (items || []).filter(i => i.data && i.data.category === cat).length;
  });
  eleventyConfig.addFilter("buildArticleSchemas", buildArticleSchemas);
  eleventyConfig.addFilter("buildHomeSchema", buildHomeSchema);

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data"
    },
    templateFormats: ["njk", "md"],
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk"
  };
};
