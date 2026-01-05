import Masonry from "https://cdn.skypack.dev/masonry-layout@4.2.2";
import imagesLoaded from "https://cdn.skypack.dev/imagesloaded";
import { createGifCard } from "../views/gifs-grid/gif-card-view.js";

export const q = (selector) => document.querySelector(selector);

export const qs = (selector) => document.querySelectorAll(selector);

/**
 * Adds/removes active class from an element in the navigation
 * The active element gets special css styling
 * @param {string} page 
 */
export const setActiveNav = (page) => {
  const navs = qs("a.nav-link");

  Array
    .from(navs)
    .forEach(element => element
      .getAttribute("data-page") === page
      ? element.classList.add("active")
      : element.classList.remove("active")
    );
};

/**
 * Attaches a click handler to the ".load-more" button that fetches additional GIF data,
 * updates pagination state, appends new GIF cards to the grid, and refreshes the Masonry layout.
 *
 * @param {Object} params
 * @param {(limit: number, offset: number) => Promise<Object[]>} params.fetchMore
 *        Async function that returns the next batch of GIF objects.
 * @param {number} params.offset
 *        Current pagination offset.
 * @param {number} params.limit
 *        Number of items to fetch per request.
 * @param {Object[]} params.allGIFs
 *        Accumulated list of all loaded GIF objects.
 *
 * @param {Object} setters
 * @param {(value: number) => void} setters.setOffset
 *        State setter for the updated offset.
 * @param {(value: Object[]) => void} setters.setAllGIFs
 *        State setter for the accumulated GIF list.
 *
 * @returns {void}
 */
export const attachLoadMoreHandler = (
  { fetchMore, offset, limit, allGIFs },
  { setOffset, setAllGIFs }
) => {
  const btn = q(".load-more");
  if (!btn) {
    return;
  }

  btn.addEventListener("click", async () => {
    const newGIFs = await fetchMore(limit, offset);
    if (newGIFs.length === 0) {
      return;
    }

    offset += limit;
    allGIFs.push(...newGIFs);

    setOffset(offset);
    setAllGIFs(allGIFs);

    const grid = q(".gif-grid");
    const items = newGIFs.map(createGifCard);

    items.forEach(gif => grid.appendChild(gif));
    
    msnry.appended(items);
    imagesLoaded(items, () => {
      msnry.layout();
    });
  });
};


let msnry = null;

/**
 * Initializes (or re-initializes) a Masonry instance for the ".gif-grid" container.
 * Destroys any existing Masonry instance, creates a new one, and triggers layout
 * recalculation after all images have finished loading.
 *
 * @returns {void}
 */
export const initMasonry = () => {
  const grid = document.querySelector(".gif-grid");
  if (!grid) {
    return;
  }

  msnry?.destroy();

  msnry = new Masonry(grid, {
    itemSelector: ".gif-card",
    columnWidth: 260,
    gutter: 16,
    fitWidth: true
  });

  imagesLoaded(grid, () => {
    msnry.layout();
  });
};
