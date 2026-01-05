/**
 * Adds a GIF ID to the user's uploads list in local storage
 * @param {string} id - The unique identifier of the uploaded GIF
 * @returns {void}
 */
export const addToUploads= (id) =>{
  localStorage.setItem("myUploads",JSON.stringify([...getUploads(),id]));
};

/**
 * Retrieves the list of user's uploaded GIF IDs from local storage
 * @returns {Array<string>} Array of GIF IDs or empty array if none exist
 */
export const getUploads = () =>{
  const uploads=localStorage.getItem("myUploads");
  return uploads ? JSON.parse(uploads) : [];
};