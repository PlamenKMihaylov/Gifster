import { createGifCard } from "./gif-card-view.js";

/**
 * Renders a Masonry-compatible GIF grid inside a container element.
 * @param {HTMLElement} container
 *        Parent element where the GIF grid will be inserted.
 * @param {Array<Object>} gifs
 * @returns {void}
 */
export const gifsGrid = (container, gifs) => {
  const grid = document.createElement("div");
  grid.className = "gif-grid";

  gifs.forEach(gif => {
    grid.appendChild(createGifCard(gif));
  });

  container.appendChild(grid);
};
