// Convert a title to a URL slug.
function slugifyAll(titles) {
  const slugs = [];
  for (let i = 1; i < titles.length; i++) {
    slugs.push(
      titles[i]
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
    );
  }
  return slugs;
}

module.exports = { slugifyAll };
