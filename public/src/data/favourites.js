import { FAVOURITES_KEY } from "../common/constants.js";

/**
 * return an object containing all favourite gifs added or an empty one
 * @returns {Object}
 */
export const getFavourites = () => {
  return JSON.parse(localStorage.getItem(FAVOURITES_KEY)) ?? {};
};

/**
 * Checks if a gif is added to favourites or not
 * @param {string} id 
 * @returns {boolean}
 */
export const isFavourite = (id) => {
  if(getFavourites()[id]) {
    return true;
  } else {
    return false;
  }
};