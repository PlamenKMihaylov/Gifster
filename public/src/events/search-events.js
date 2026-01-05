import { CONTAINER_SELECTOR, QUERY_LIMIT } from "../common/constants.js";
import { autocompleteGIFs, searchGIFs } from "../requests/request-service.js";
import { gifsGrid } from "../views/gifs-grid/gifs-grid-view.js";
import { toSearchView } from "../views/search-view.js";
import { attachLoadMoreHandler, initMasonry, q } from "./helper.js";

let offset = 0;
let searchGIFsAcc = [];
/**
 * Executes a GIF search based on the provided search term, renders the initial results,
 * initializes the Masonry grid layout, and wires up incremental loading via a
 * "load more" handler.
 * @param {string} searchTerm
 *        Raw user input used to query the GIF search API.
 * @returns {Promise<void>}
 */

export const renderSearchItems = async (searchTerm) => {
  const term = searchTerm.trim();

  try {
    if (term.length < 2) {
      return;
    }

    offset = 0;
    searchGIFsAcc = [];

    const gifs = await searchGIFs(term, QUERY_LIMIT, offset);
    offset += QUERY_LIMIT;
    searchGIFsAcc.push(...gifs);

    q(CONTAINER_SELECTOR).innerHTML = toSearchView(searchGIFsAcc, term);
    const section = q(".search-results");
    gifsGrid(section, searchGIFsAcc);

    requestAnimationFrame(() => {
      initMasonry();
    });

    attachLoadMoreHandler(
      { fetchMore: (offset, limit) => searchGIFs(term, limit, offset),
        offset,
        limit: QUERY_LIMIT,
        allGIFs: searchGIFsAcc },
      {
        setOffset: v => offset = v,
        setAllGIFs: v => searchGIFsAcc = v
      }
    );
  } catch (err) {
    console.log(err);
    return [];
  }
};

/**
 * Creates a debounced version of a function that delays its execution until
 * after a specified wait time has elapsed since the last invocation.
 *
 * @param {Function} fn
 *        Function to debounce.
 * @param {number} [delay=300]
 *        Delay in milliseconds before invoking the function.
 *
 * @returns {Function}
 *          Debounced function.
 */

const debounce = (fn, delay = 300) => {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), delay);
  };
};

/**
 * Renders an autocomplete suggestion list inside a container element.
 * @param {HTMLElement} container
 *        DOM element that will contain the autocomplete list.
 * @param {Array<{ name: string }>} items
 *        List of autocomplete result objects.
 * @returns {void}
 */
const renderAutocomplete = (container, items) => {
  container.innerHTML = items
    .map((item, i) => `<li data-index="${i}">${item.name}</li>`)
    .join("");
};

/**
 * Sets up autocomplete behavior for a search input, including debounced
 * fetching of suggestions, rendering results, and handling selection clicks.
 * @param {HTMLInputElement} input
 *        Input element used for typing the search query.
 * @param {HTMLElement} container
 *        Container element where autocomplete suggestions are rendered.
 * @returns {void}
 */
const setupAutocomplete = (input, container) => {
  const fetchAutocomplete = debounce(async (value) => {
    if (value.length < 1) {
      container.innerHTML = "";
      return;
    }

    const results = await autocompleteGIFs(value, 4);
    renderAutocomplete(container, results);
  }, 300);

  input.addEventListener("input", (e) => {
    fetchAutocomplete(e.target.value.trim());
  });

  container.addEventListener("click", (e) => {
    if (e.target.tagName !== "LI") {
      return;
    }

    input.value = e.target.textContent;
    container.innerHTML = "";
    renderSearchItems(input.value);
  });
};


//Public API

/**
 * Initializes all search-related UI behavior across the application.
 * @returns {void}
 */
export const initSearch = () => {
  // Home search (with autocomplete)
  const homeInput = q(".search");
  const autocompleteBox = q(".autocomplete");
  const homeButton = q("#searchButton");

  if (homeInput && autocompleteBox) {
    setupAutocomplete(homeInput, autocompleteBox);
  }
  //Banner Search Enter
  if (homeInput) {
    homeInput.addEventListener("keyup", (e) => {
      if(e.key === "Enter") {
        renderSearchItems(e.target.value.trim());
      }
    });
  }
  //Banner Search Button Click
  homeButton.addEventListener("click", () => {
    const term = homeInput.value.trim();
    if(term.length < 2) {
      return;
    }
    renderSearchItems(term);
  });

  // Banner Search Autocomplete Click
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-container")) {
      autocompleteBox?.replaceChildren();
    }
  });
  
  // Navbar search Enter
  const navInput = q(".nav-search");
  if (navInput) {
    navInput.addEventListener("keyup", (e) => {
      if (e.key === "Enter") {
        renderSearchItems(e.target.value.trim());
      }
    });
  }
  
};

