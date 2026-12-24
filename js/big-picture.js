import { isEscapeKey } from './util.js';

const COMMENTS_PER_PORTION = 5;
const AVATAR_SIZE = 35;

const bigPictureElement = document.querySelector('.big-picture');
const closeButtonElement = bigPictureElement
  .querySelector('.big-picture__cancel');
const imageElement = bigPictureElement.querySelector('.big-picture__img img');
const likesCountElement = bigPictureElement.querySelector('.likes-count');
const captionElement = bigPictureElement.querySelector('.social__caption');
const commentsListElement = bigPictureElement
  .querySelector('.social__comments');
const commentCountElement = bigPictureElement
  .querySelector('.social__comment-count');
const commentsLoaderElement = bigPictureElement
  .querySelector('.comments-loader');
const bodyElement = document.querySelector('body');

let commentsShown = 0;
let comments = [];

const createComment = (comment) => {
  const commentElement = document.createElement('li');
  commentElement.classList.add('social__comment');

  const avatarElement = document.createElement('img');
  avatarElement.classList.add('social__picture');
  avatarElement.src = comment.avatar;
  avatarElement.alt = comment.name;
  avatarElement.width = AVATAR_SIZE;
  avatarElement.height = AVATAR_SIZE;

  const textElement = document.createElement('p');
  textElement.classList.add('social__text');
  textElement.textContent = comment.message;

  commentElement.append(avatarElement, textElement);

  return commentElement;
};

const renderComments = () => {
  let commentsToRender = commentsShown + COMMENTS_PER_PORTION;

  if (commentsToRender >= comments.length) {
    commentsToRender = comments.length;
    commentsLoaderElement.classList.add('hidden');
  } else {
    commentsLoaderElement.classList.remove('hidden');
  }

  const fragment = document.createDocumentFragment();

  comments.slice(commentsShown, commentsToRender).forEach((comment) => {
    const commentElement = createComment(comment);
    fragment.append(commentElement);
  });

  commentsListElement.append(fragment);
  commentsShown = commentsToRender;

  const commentsShownElement = document.createElement('span');
  commentsShownElement.classList.add('social__comment-shown-count');
  commentsShownElement.textContent = commentsShown;

  const commentsTotalElement = document.createElement('span');
  commentsTotalElement.classList.add(
    'comments-count',
    'social__comment-total-count'
  );
  commentsTotalElement.textContent = comments.length;

  commentCountElement.replaceChildren(
    commentsShownElement,
    ' из ',
    commentsTotalElement,
    ' комментариев'
  );
};

const onCommentsLoaderClick = (evt) => {
  evt.preventDefault();
  renderComments();
};

const renderPictureDetails = (photo) => {
  imageElement.src = photo.url;
  imageElement.alt = photo.description;
  likesCountElement.textContent = photo.likes;
  captionElement.textContent = photo.description;
};

const onDocumentKeydown = (evt) => {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closeBigPicture();
  }
};

const onCloseButtonClick = () => {
  closeBigPicture();
};

const openBigPicture = (photo) => {
  bigPictureElement.classList.remove('hidden');
  bodyElement.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
  closeButtonElement.addEventListener('click', onCloseButtonClick);

  renderPictureDetails(photo);

  comments = photo.comments;
  commentsListElement.innerHTML = '';
  commentsShown = 0;
  renderComments();

  commentsLoaderElement.addEventListener('click', onCommentsLoaderClick);
};

function closeBigPicture () {
  bigPictureElement.classList.add('hidden');
  bodyElement.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  closeButtonElement.removeEventListener('click', onCloseButtonClick);
  commentsLoaderElement.removeEventListener('click', onCommentsLoaderClick);
  commentsShown = 0;
}

export { openBigPicture };
