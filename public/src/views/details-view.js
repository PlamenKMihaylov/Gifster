/**\n * Creates and returns the GIF details view with user information, GIF image, and related tags\n * @param {Object} gif - The GIF object containing all gif data\n * @param {Array} tags - Array of related tag objects\n * @returns {HTMLElement} Section element containing the complete details view\n */

export const gifDetailsView = (gif,tags) => {
  
  const hasUser = gif.user && Object.keys(gif.user).length > 0;
  const avatarUrl = hasUser ? gif.user.avatar_url : "https://via.placeholder.com/120";
  const displayName = hasUser ? (gif.user.display_name || gif.user.username || "Anonymous") : "Anonymous";
  const username = hasUser ? (gif.user.username || "anonymous") : "anonymous";

  const section = document.createElement("section");
  section.className = "gif-details";
  section.innerHTML = `
    <div class="details-container">
      <div class="user-info">
        <img src="${avatarUrl}" alt="${displayName}'s avatar" class="avatar-photo">
        <h3>${displayName}</h3>
        <p class="username">@${username}</p>
      </div>
      
      <div class="gif-main">
        <img src="${gif.images.original.url}" alt="${gif.title}" class="gif-image">
        <h2 class="gif-title">${gif.title.split("by")[0] || "Untitled GIF"}</h2>
        <p class="uploaded-by">
          Uploaded by <strong>${gif.username || "Anonymous"}</strong>
        </p>
        <div class="tags-container">
          ${tags.map(tag=>`<span class="tag">#${tag.name}</span>`).join("")}
        </div>
      </div>
    </div>
    
    <div class="related-section">
      <h3>Related GIFs</h3>
    </div>
  `;

  return section;
};