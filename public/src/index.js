import { HOME } from "./common/constants.js";
import { loadPage, renderGifDetails } from "./events/navigation-events.js";
import { initNavigation } from "./events/navigation-events.js";

document.addEventListener("DOMContentLoaded", async () => {

  await initNavigation();

  document.addEventListener('click', (e) => {

    if(e.target.classList.contains('nav-link')) {
      
      loadPage(e.target.getAttribute('data-page'));
    }
    
    const card = e.target.closest(".gif-card");
    if(card) {
      renderGifDetails(card.dataset.gifId);
      return;
    }

  });

  loadPage(HOME);
});
