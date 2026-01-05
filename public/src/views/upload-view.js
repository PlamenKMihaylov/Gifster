
import { uploadGIF } from "../requests/request-service.js";
import { addToUploads } from "../events/upload-events.js";
import { loadPage } from "../events/navigation-events.js";
import { MYUPLOADS } from "../common/constants.js";

/**
 * Creates the upload view with file input and form for uploading GIFs
 * Handles form submission, file upload, and navigation to My Uploads on success
 * @returns {HTMLElement} Div element containing the upload form interface
 */
export const renderUploadView=()=>{


  const div=document.createElement("div");
  div.className = "upload-container";
  div.innerHTML=`
<div class="upload-content">
    <h1>Gifster Upload</h1>
    <h3>Upload your own GIFs to share with the world!</h3>
    <form id="upload-form" enctype="multipart/form-data">
        <div class="file-input-wrapper">
            <input id="file-input" name="file" type="file" accept="image/gif" multiple>
            <label for="file-input" class="file-input-label">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="17 8 12 3 7 8"/>
                    <line x1="12" y1="3" x2="12" y2="15"/>
                </svg>
                <span class="file-input-text">Choose GIF files or drag & drop</span>
                <span class="file-input-hint">Supports multiple files</span>
            </label>
        </div>
        <div class="tags-input-wrapper">
            <input name="tags" type="text" placeholder="Add tags separated by commas" class="tags-input">
        </div>
        <button type="submit" class="upload-btn">Upload GIF</button>
    </form>
</div>
`;


  const form=div.querySelector("#upload-form");

  console.log(form);
  form?.addEventListener("submit",async (e)=>{
    e.preventDefault();
    console.log("submitted");
    const formData=new FormData(form);
    try{
      const data=await uploadGIF(formData.get("file"),formData.get("tags"));
      addToUploads(data.id);
      loadPage(MYUPLOADS);
    }catch(err){
      console.log(err);
      alert("An error occurred during upload.");
    }
  });

  return div;
};