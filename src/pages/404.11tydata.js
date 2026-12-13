const data = require("../_data/notFoundPage.json");

module.exports = {
  ...data,
  layout: "layouts/base.njk",
  permalink: "/404.html",
  is404: true,
  noindex: true
};
