const data = require("../_data/calculatorPage.json");

module.exports = {
  ...data,
  layout: "layouts/article.njk",
  permalink: "/hroniki-akashi-raschet-online.html",
  tags: ["knowledgeBase"],
  schemaPreset: "calculator",
  hasCalculator: true,
  skipEnhance: true
};
