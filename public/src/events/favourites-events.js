import { FAVOURITES_KEY } from "../common/constants.js";
import { getFavourites } from "../data/favourites.js";

/**
 * Checks if a gif is added in fav storage and removes it.
 * Else if the id isn't available in the storage object, the gif gets added to it.
 * @returns {void}
 * @param {object} gif 
 */
export const toggleFavourite = (gif) => {
  const favs = getFavourites();

  if(favs[gif.id]) {
    delete favs[gif.id];
  } else {
    favs[gif.id] = gif;
  }

  localStorage.setItem(FAVOURITES_KEY, JSON.stringify(favs));
};