import { API_KEY } from "../common/constants.js";

/**
 * Searches GIFs on Giphy by a given term with pagination support.
 * @async
 * @param {string} searchTerm
 * @param {number} limit
 * @param {number} offset
 * @returns {Promise<Array>}
 *          Array of GIF objects or empty array on error.
 */
export const searchGIFs = async (searchTerm, limit, offset) => {
  try {
    const res = await fetch((`https://api.giphy.com/v1/gifs/search?api_key=${API_KEY}&q=${encodeURIComponent(searchTerm)}&limit=${limit}&offset=${offset}`));
    const data = await res.json();
    if (data.data) {
      return data.data;
    }
  } catch (err) {
    console.log(err);
    return [];
  }
};

/**
 * Fetches trending GIFs from Giphy with pagination.
 * @async
 * @param {number} limit
 * @param {number} offset
 * @returns {Promise<Array>}
 *          Array of trending GIF objects or empty array on error.
 */
export const trendingGIFs = async (limit = 24, offset = 0) => {
  try {
    offset = Math.min(offset, 499);
    const res = await fetch(`https://api.giphy.com/v1/gifs/trending?api_key=${API_KEY}&limit=${limit}&offset=${offset}`);
    const data = await res.json();
    if(data.data) {
      return data.data;
    }
  } catch (err) {
    console.log(err);
    return [];
  }
};

/**
 * Fetches autocomplete tag suggestions for a partial query from Giphy.
 * @async
 * @param {string} query
 * @param {number} [limit=4]
 *        Maximum number of suggestions to return.
 * @returns {Promise<Array>}
 *          Array of autocomplete tag objects or empty array on error.
 */
export const autocompleteGIFs = async (query, limit = 4) => {
  try {
    const res = await fetch(`https://api.giphy.com/v1/gifs/search/tags?api_key=${API_KEY}&q=${encodeURIComponent(query)}&limit=${limit}`);
    const data = await res.json();
    if(data.data) {
      return data.data;
    }
  } catch (err) {
    console.log(err);
    return [];
  }
};

/**
 * Fetches a single random GIF from Giphy.
 * @async
 * @returns {Promise<Object|Array>}
 *          Random GIF object or empty array on error.
 */
export const randomGIF = async () => {
  try {
    const res = await fetch(`https://api.giphy.com/v1/gifs/random/?api_key=${API_KEY}`);
    const data = await res.json();
    if(data.data) {
      return data.data;
    }
  } catch (err) {
    console.log(err);
    return [];
  }
};

/**
 * Fetches a single GIF by its unique Giphy ID.
 * @async
 * @param {string} gifId
 * @returns {Promise<Object|Array>}
 *          GIF object or empty array on error.
 */
export const getGifByID = async (gifId) => {
  try {
    const res = await fetch(`https://api.giphy.com/v1/gifs/${gifId}/?api_key=${API_KEY}`);
    const data = await res.json();
    if(data.data) {
      return data.data;
    }
  } catch (err) {
    console.log(err);
    return [];
  }
};

/**
 * Fetches related search suggestions/tags for a given search term from Giphy API
 * @async
 * @param {string} searchTerm - The term to get suggestions for
 * @returns {Promise<Array>} Array of related tag objects or empty array on error
 */
export const getSearchSuggestions = async (searchTerm) => {
  try{
    const res= await fetch(`https://api.giphy.com/v1/tags/related/${searchTerm}?api_key=${API_KEY}`);
    const data = await res.json();
    if(data.data) {
      return data.data;
    }
  } catch(err) {
    console.log(err);
    return [];
  }
};

/**
 * Retrieves all available GIF categories from the Giphy API
 * @async
 * @returns {Promise<Array>} Array of category objects or empty array on error
 */
export const getCategories = async () => {
  try{
    const res= await fetch(`https://api.giphy.com/v1/gifs/categories?api_key=${API_KEY}`);
    const data = await res.json();
    if(data.data) {
      return data.data;
    }
  }catch(err){
    console.log(err);
    return [];
  }
};

/**
 * Uploads a GIF file to Giphy with associated tags
 * @async
 * @param {File} file - The GIF file to upload
 * @param {string} tags - Comma-separated tags for the GIF
 * @returns {Promise<Object|null>} Upload response data or null on error
 */
export const uploadGIF = async (file,tags) => {
  try {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("api_key", API_KEY);
    formData.append("country_code", "BGR");
    formData.append("region", "BG");
    //you must add your giphy username as a second argument down
    formData.append("username","");
    formData.append("tags", tags);

    const res = await fetch("https://upload.giphy.com/v1/gifs", {
      method: "POST",
      body: formData
    });
        
    const data = await res.json();
    if (data.data) {
      return data.data;
    }
  } catch (err) {
    console.log(err);
    return null;
  }
};