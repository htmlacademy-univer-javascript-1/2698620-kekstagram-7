import { renderThumbnails } from './thumbnails.js';
import { initUploadForm } from './form.js';
import { getData } from './api.js';
import { showAlert, debounce } from './util.js';
import { initFilters } from './filter.js';

const RERENDER_DELAY = 500;

const debouncedRenderThumbnails = debounce(renderThumbnails, RERENDER_DELAY);

initUploadForm();

getData()
  .then((photos) => {
    renderThumbnails(photos);
    initFilters(photos, debouncedRenderThumbnails);
  })
  .catch((error) => {
    showAlert(error.message);
  });
