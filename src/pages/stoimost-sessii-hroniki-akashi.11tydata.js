const data = require("../_data/pricingPage.json");

module.exports = {
  ...data,
  layout: "layouts/article.njk",
  permalink: "/stoimost-sessii-hroniki-akashi.html",
  tags: ["knowledgeBase"],
  schemaPreset: "pricing",
  skipEnhance: true
};
