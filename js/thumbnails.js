import { openBigPicture } from './big-picture.js';

const picturesContainerElement = document.querySelector('.pictures');
const pictureTemplateElement = document.querySelector('#picture')
  .content
  .querySelector('.picture');

const clearThumbnails = () => {
  const thumbnailElements = picturesContainerElement
    .querySelectorAll('.picture');
  thumbnailElements.forEach((thumbnailElement) => thumbnailElement.remove());
};

const createThumbnail = (photo) => {
  const thumbnailElement = pictureTemplateElement.cloneNode(true);
  const imageElement = thumbnailElement.querySelector('.picture__img');
  const likesElement = thumbnailElement.querySelector('.picture__likes');
  const commentsElement = thumbnailElement
    .querySelector('.picture__comments');

  imageElement.src = photo.url;
  imageElement.alt = photo.description;
  likesElement.textContent = photo.likes;
  commentsElement.textContent = photo.comments.length;

  const onThumbnailClick = (evt) => {
    evt.preventDefault();
    openBigPicture(photo);
  };

  thumbnailElement.addEventListener('click', onThumbnailClick);

  return thumbnailElement;
};

const renderThumbnails = (photos) => {
  clearThumbnails();

  const picturesFragment = document.createDocumentFragment();

  photos.forEach((photo) => {
    picturesFragment.append(createThumbnail(photo));
  });

  picturesContainerElement.append(picturesFragment);
};

export { renderThumbnails };
