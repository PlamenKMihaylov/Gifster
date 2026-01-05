/**
 * Generates the HTML markup for the random GIF fallback view.
 * - Displays a message when no favourite GIFs exist.
 * - Provides a section intended to showcase a randomly fetched GIF.
 * @returns {string}
 *          HTML string for the random GIF view.
 */
export const randomGIFView = () => {
  return `
    <section class="random-gif-results">
      <h2>Oops, No GIFs loved yet. 😔</h2>
      <h3>Here's a cool random gif though</h3>
    </section>
    `;
};