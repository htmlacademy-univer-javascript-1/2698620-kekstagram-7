import { renderThumbnails } from './thumbnails.js';
import { initUploadForm } from './form.js';
import { getData } from './api.js';
import { showAlert } from './util.js';

initUploadForm();

getData()
  .then((photos) => {
    renderThumbnails(photos);
  })
  .catch((error) => {
    showAlert(error.message);
  });
