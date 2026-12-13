const data = require("../_data/reviewsPage.json");

module.exports = {
  ...data,
  layout: "layouts/article.njk",
  permalink: "/otzyvy-khroniki-akashi.html",
  tags: ["knowledgeBase"],
  schemaPreset: "reviews",
  skipEnhance: true
};
