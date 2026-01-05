/**
 * Generates the HTML markup for the home view.
 *
 * - Renders the hero banner with title, subtitle, and search UI.
 * - Includes an autocomplete-enabled search input and search button.
 * - Provides sections for trending GIFs and incremental loading.
 *
 * @returns {string}
 *          HTML string representing the home page layout.
 */
export const toHomeView = () => `
<section id="hero-banner">
  <div class="hero-inner">
    <p class="eyebrow">✨ Find the perfect GIF</p>

    <h1>
      Discover & Share <span>Amazing GIFs</span>
    </h1>

    <p class="subtitle">
      Search millions of GIFs from Giphy. Express yourself with the perfect reaction.
    </p>

    <div class="search-container">
      <input
        type="search"
        id="textInput"
        class="search"
        placeholder="Search for GIFs..."
        autocomplete="off"
      />
      <button id="searchButton">Search</button>

      <ul class="autocomplete"></ul>
    </div>
  </div>
</section>

<section id="trending-gifs" class="trending-gifs">
  <h2>Trending GIFs</h2>
</section>
<section id="load-more">
  <button class="load-more">Load More</button> 
</section>
`;
