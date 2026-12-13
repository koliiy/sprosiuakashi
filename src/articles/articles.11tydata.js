module.exports = {
  layout: "layouts/article.njk",
  tags: ["articles", "knowledgeBase"],
  eleventyComputed: {
    permalink: (data) => `/${data.slug || data.page.fileSlug}.html`
  }
};
