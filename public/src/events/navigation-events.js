import { HOME, CONTAINER_SELECTOR, QUERY_LIMIT, FAVOURITES, TRENDING, CATEGORIES,UPLOAD,MYUPLOADS } from "../common/constants.js";
import { getFavourites } from "../data/favourites.js";
import { getGifByID, randomGIF, trendingGIFs,getSearchSuggestions } from "../requests/request-service.js";
import { gifDetailsView } from "../views/details-view.js";
import { favouritesView } from "../views/favourites-view.js";
import { gifsGrid } from "../views/gifs-grid/gifs-grid-view.js";
import { toHomeView } from "../views/home-view.js";
import { randomGIFView } from "../views/random-gif-view.js";
import { trendingView } from "../views/trending-view.js";
import { attachLoadMoreHandler, q, setActiveNav, initMasonry } from "./helper.js";
import { initSearch } from "./search-events.js";
import { searchGIFs } from "../requests/request-service.js";
import { toSearchView } from "../views/search-view.js";
import { getCategories } from "../requests/request-service.js";
import { categoriesView } from "../views/categories-view.js";
import { renderUploadView } from "../views/upload-view.js";
import { getUploads } from "./upload-events.js";
import { renderMyUploadsView } from "../views/uploaded-view.js";


let offset = 0;
let allGIFs = [];
let searchGIFsAcc = [];

/**
 * Initializes the navigation by fetching categories and populating the dropdown menu
 * Creates category links dynamically and appends them to the categories dropdown
 * @async
 * @returns {Promise<void>}
 */
export const initNavigation = async () => {
  try {
    const categories = await getCategories();
    const dropdownMenu = document.getElementById("categories-dropdown-menu");
    
    if (dropdownMenu) {
      dropdownMenu.innerHTML = "";
      
      categories.forEach(category => {
        const link = document.createElement("a");
        link.href="#";
        link.className = "nav-link";
        link.setAttribute("data-page", "categories");
        link.setAttribute("data-category", category.name);
        link.textContent = category.name;
        dropdownMenu.appendChild(link);
      });
    }
  } catch (err) {
    console.log("Error loading categories:", err);
  }
};


/**
 * Renders the selected from navigation Page layout
 * @param {string} page 
 * @returns {HTML}
 */
export const loadPage = (page = '') => {
  switch (page) {
  case HOME:
    setActiveNav(HOME);
    return renderHome();

  case TRENDING:
    setActiveNav(TRENDING);
    return renderTrending();
    
  case FAVOURITES:
    setActiveNav(FAVOURITES);
    return renderFavourites();

  case CATEGORIES:
    setActiveNav(CATEGORIES);
    console.log(event.target.getAttribute("data-category"));
    return renderCategories(event.target.getAttribute("data-category"));

  case UPLOAD:
    setActiveNav(UPLOAD);
    return renderUpload();

  case MYUPLOADS:
    setActiveNav(MYUPLOADS);
    console.log("my uploads");
    return renderMyUploads();

  default: return null;
  }
};


/**
 * Renders the home page including a hero search bar section and trending gifs section
 * Fetches trending gifs then displays them with Masonry layout
 * @param {}
 * @async
 * @returns {Promise<void>}
 */
export const renderHome = async () => {
  try {
    offset = 0;
    allGIFs = await trendingGIFs(QUERY_LIMIT, offset);
    offset += QUERY_LIMIT;
    q(CONTAINER_SELECTOR).innerHTML = toHomeView();
    const section = q("#trending-gifs");
    gifsGrid(section, allGIFs);

    requestAnimationFrame(() => {
      initMasonry();
    });

    initSearch();

    attachLoadMoreHandler(
      { fetchMore: (offset, limit) => trendingGIFs(limit, offset),
        offset,
        limit: QUERY_LIMIT,
        allGIFs },
      {
        setOffset: v => offset = v,
        setAllGIFs: v => allGIFs = v
      }
    );
  } catch(err) {
    console.log(err);
  }
};

/**
 * Renders the trending gifs page with a single gifs section
 * Fetches trending gifs then displays them with Masonry layout
 * @param {}
 * @async
 * @returns {Promise<void>}
 */
export const renderTrending = async () => {
  try {
    offset = 0;
    allGIFs = await trendingGIFs(QUERY_LIMIT, offset);
    offset += QUERY_LIMIT;
    q(CONTAINER_SELECTOR).innerHTML = trendingView();
    const section = q("#trending-gifs");
    gifsGrid(section, allGIFs);

    requestAnimationFrame(() => {
      initMasonry();
    });

    attachLoadMoreHandler(
      { fetchMore: (offset, limit) => trendingGIFs(limit, offset),
        offset,
        limit: QUERY_LIMIT,
        allGIFs },
      {
        setOffset: v => offset = v,
        setAllGIFs: v => allGIFs = v
      }
    );
  } catch(err) {
    console.log(err);
  }
};

/**
 * Renders the favourites page including favorites grid or displays a random gif if no favourites are added
 * Displays favourite gifs with Masonry layout
 * @param {}
 * @async
 * @returns {Promise<void>}
 */
export const renderFavourites = async () => {
  try {
    const favs = getFavourites();
    const isEmpty = Object.keys(favs).length === 0;

    if (isEmpty) {
      const gif = await randomGIF();
      q(CONTAINER_SELECTOR).innerHTML = randomGIFView();
      const section = q(".random-gif-results");
      gifsGrid(section, [gif]);

      return;
    } else {
      q(CONTAINER_SELECTOR).innerHTML = favouritesView();
      const section = q(".favourite-gifs");
      gifsGrid(section, Object.values(favs));
      requestAnimationFrame(() => {
        initMasonry();
      });

      return;
    }

  } catch (err) {
    console.log(err);
  }
};

/**
 * Renders the GIF details page including user info, the GIF, and related GIFs
 * Fetches GIF data, related tags, and similar GIFs then displays them with Masonry layout
 * @async
 * @param {string} gifId - The unique identifier of the GIF to display
 * @returns {Promise<void>}
 */
export const renderGifDetails = async (gifId) => {
  try {    
    const gif = await getGifByID(gifId);
    let relatedTags= await getSearchSuggestions(gif.title);
  
    if(!gif) {
      return;
    }

    offset = 0;
    searchGIFsAcc = [];

    const gifs = await searchGIFs(gif.title, QUERY_LIMIT, offset);
    offset += QUERY_LIMIT;
    searchGIFsAcc.push(...gifs);

    const detailsHTML = gifDetailsView(gif, relatedTags).outerHTML;
    const searchHTML = toSearchView(searchGIFsAcc, gif.title);
    
    q(CONTAINER_SELECTOR).innerHTML = detailsHTML + searchHTML;
    const section = q(".search-results");
    gifsGrid(section, searchGIFsAcc);
   
    requestAnimationFrame(() => {
      initMasonry();
    });
   
    attachLoadMoreHandler(
      { fetchMore: (offset, limit) => searchGIFs(gif.title, limit, offset),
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
  }
};

/**
 * Renders the categories page with a sidebar of categories and results area
 * @async
 * @param {string} [category] - Optional category to display initially
 * @returns {Promise<void>}
 */
export const renderCategories = async (category) => {
  try {
    const categories = await getCategories();
    q(CONTAINER_SELECTOR).innerHTML = "";  
    q(CONTAINER_SELECTOR).append(categoriesView(categories,category));
   
  } catch (err) {
    console.log(err);
  }
};

/**
 * Renders the upload page where users can upload GIFs
 * Clears the container and displays the upload form view
 * @async
 * @returns {Promise<void>}
 */
export const renderUpload = async () =>{
  try {
    console.log("upload");
    q(CONTAINER_SELECTOR).innerHTML = "";
    q(CONTAINER_SELECTOR).append(renderUploadView());
   
  } catch (err) {
    console.log(err);
  }
};

/**
 * Renders the My Uploads page showing user's uploaded GIFs
 * Displays a random GIF with message if no uploads exist
 * @async
 * @returns {Promise<void>}
 */
export const renderMyUploads = async () =>{
  try {
    console.log("my uploads");
    q(CONTAINER_SELECTOR).innerHTML = renderMyUploadsView();
    let uploadsIDs= getUploads();
   
    if (uploadsIDs.length === 0) {
      const gif = await randomGIF();
      q(CONTAINER_SELECTOR).innerHTML = randomGIFView();
      const section = q(".random-gif-results");
      section.querySelector("h2").textContent="Oops, No GIFs uploaded yet. 😔";
      gifsGrid(section, [gif]);

    
    } else {
      let uploadsGifs=[];

      for(const id of uploadsIDs){
        const gif= await getGifByID(id);
        uploadsGifs.push(gif);
      }

      const section = q("#uploads-grid");
      gifsGrid(section, uploadsGifs);

      requestAnimationFrame(() => {
        initMasonry();
      });

   

    }
   
  } catch (err) {
    console.log(err);
  }
};