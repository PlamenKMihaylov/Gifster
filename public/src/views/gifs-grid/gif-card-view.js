import { GIF_WIDTH } from "../../common/constants.js";
import { isFavourite } from "../../data/favourites.js";
import { toggleFavourite } from "../../events/favourites-events.js";

/**
 * Creates a DOM element representing a single GIF card.
 * @param {Object} gif
 *        GIF object returned by the Giphy API.
 *
 * @returns {HTMLDivElement}
 */
export const createGifCard = (gif) => {
  const ratio =
    gif.images.fixed_width.height /
    gif.images.fixed_width.width;

  const height = Math.round(GIF_WIDTH * ratio);

  const div = document.createElement("div");
  div.className = "gif-card";
  div.style.height = `${height}px`;
  div.dataset.gifId = gif.id;

  const fav = isFavourite(gif.id);

  div.innerHTML = `
    <img
      src="${gif.images.fixed_width.url}"
      alt="${gif.title}"
      class="gif-thumb"
    >

    <button class="fav-btn">
      <img
        src="icons/${fav ? "heart-filled" : "heart-outline"}.svg"
        class="heart-icon"
      />
    </button>
  `;

  const btn = div.querySelector(".fav-btn");
  const icon = div.querySelector(".heart-icon");

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleFavourite(gif);
    icon.src = isFavourite(gif.id) ? "icons/heart-filled.svg" : "icons/heart-outline.svg";
  });

  return div;
}