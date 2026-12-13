const home = require("../_data/home.json");

module.exports = {
  layout: "layouts/base.njk",
  permalink: "/index.html",
  isHome: true,
  hasCalculator: true,
  canonicalPath: "/",
  seoTitle: home.seo.title,
  seoDescription: home.seo.description,
  seoKeywords: home.seo.keywords
};
