/**
 * Generates the HTML markup for the trending GIFs view.
 * @param {Array<Object>} gifs
 *        Array of trending GIF objects.
 *
 * @returns {string}
 *          HTML string representing the trending view layout.
 */
export const trendingView = (gifs) => {
    return `
    <section id="trending-gifs" class="trending-gifs">
      <h2>Trending GIFs</h2>
    </section>
    <section id="load-more">
      <button class="load-more">Load More</button> 
    </section>
`;
};
