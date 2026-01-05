/**
 * Generates the HTML markup for the search results view.
 * @param {Array<Object>} gifs
 *        Array of GIF objects returned by the search.
 * @param {string} searchTerm
 *        User-provided search query.
 * @returns {string}
 *          HTML string representing the search results layout.
 */
export const toSearchView = (gifs, searchTerm) => {
  if (!gifs || gifs.length === 0) {
    return `
      <section class="search-results">
        <h2>No results for "<span>${searchTerm}</span>"</h2>
      </section>
    `;
  }

  return `
    <section class="search-results">
      <h2>Results for "<span>${searchTerm}</span>"</h2>
    </section>
    <section id="load-more">
      <button class="load-more">Load More</button>
    </section>
  `;
};
