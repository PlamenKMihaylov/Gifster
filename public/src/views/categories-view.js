import { searchGIFs } from "../requests/request-service.js";
import { toSearchView } from "./search-view.js";
import { gifsGrid } from "./gifs-grid/gifs-grid-view.js";
import { QUERY_LIMIT } from "../common/constants.js";
import { q } from "../events/helper.js";
import { initMasonry } from "../events/helper.js";
import { attachLoadMoreHandler } from "../events/helper.js";

let offset=0;
let searchGIFsAcc=[];

/**
 * Renders GIFs for a specific category in the results container
 * @async
 * @param {HTMLElement} section - The section element containing the categories container
 * @param {string} category - The category name to fetch GIFs for
 * @returns {Promise<void>}
 */
export const renderCategory= async (section,category) =>{
  try{
    offset = 0;
    searchGIFsAcc = [];
    
    const gifs = await searchGIFs(category, QUERY_LIMIT, offset);
    offset += QUERY_LIMIT;
    searchGIFsAcc.push(...gifs);
        
    const resultsContainer = section.querySelector(".categories-results");
    if (resultsContainer) {
      resultsContainer.innerHTML = "";
    }
        
    resultsContainer.insertAdjacentHTML("beforeend", toSearchView(searchGIFsAcc, category));
        
        
    const searchResultsSection = q(".search-results");
    gifsGrid(searchResultsSection, searchGIFsAcc);
       
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        initMasonry();
      });
    });
       
    attachLoadMoreHandler(
      { fetchMore: (offset, limit) => searchGIFs(category, limit, offset),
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
 * Creates the categories view with a sidebar list of categories and results container
 * @param {Array} categories - Array of category objects from Giphy API
 * @param {string} [category] - Optional category to render initially
 * @returns {HTMLElement} Section element containing the categories layout
 */
export const categoriesView = (categories,category) => {
    
  const section=document.createElement("section");
  section.id="categories-container";
  section.innerHTML=`
        <div class="categories-list">
            <h2>Categories</h2>
            ${categories.map(category => {
    console.log(category.name); return `
                <div class="category-item">
                    <a href="#" class="category-name" data-category="${category.name}" data-page="categories">${category.name}</a>
                </div>
            `;
  }).join("")}
        </div>
        <div class="categories-results">
        </div>
        `;
    
    const categoryItems = section.querySelectorAll(".category-name");

  categoryItems.forEach(categoryItem => {
    categoryItem.addEventListener("click", (e)=>{
      e.preventDefault();
      e.stopPropagation();
      renderCategory(section,categoryItem.textContent); 
               
    });
  });
    
  if(category) {
    renderCategory(section,category);
  }
    
  return section;
};
