import { isEscapeKey } from './util.js';
import { initScale, resetScale } from './scale.js';
import { initEffects, resetEffects } from './effect.js';
import { sendData } from './api.js';
import {
  isMessageOpen,
  showSuccessMessage,
  showErrorMessage
} from './message.js';

const MAX_HASHTAG_COUNT = 5;
const MAX_COMMENT_LENGTH = 140;
const VALID_SYMBOLS = /^#[a-zа-яё0-9]{1,19}$/i;
const FILE_TYPES = ['jpg', 'jpeg', 'png'];

const ValidatorPriority = {
  COUNT: 1,
  UNIQUE: 2,
  PATTERN: 3,
};

const ErrorText = {
  INVALID_COUNT: `Максимум ${MAX_HASHTAG_COUNT} хэш-тегов`,
  NOT_UNIQUE: 'Хэш-теги не должны повторяться',
  INVALID_PATTERN: 'Неправильный хэш-тег',
  INVALID_COMMENT: `Максимум ${MAX_COMMENT_LENGTH} символов`,
};

const SubmitButtonText = {
  IDLE: 'Опубликовать',
  SENDING: 'Публикую...',
};

const bodyElement = document.querySelector('body');
const formElement = document.querySelector('.img-upload__form');
const overlayElement = formElement.querySelector('.img-upload__overlay');
const cancelButtonElement = formElement.querySelector('.img-upload__cancel');
const submitButtonElement = formElement.querySelector('.img-upload__submit');
const fileFieldElement = formElement.querySelector('.img-upload__input');
const hashtagFieldElement = formElement.querySelector('.text__hashtags');
const commentFieldElement = formElement.querySelector('.text__description');
const photoPreviewElement = formElement
  .querySelector('.img-upload__preview img');
const effectPreviewElements = formElement
  .querySelectorAll('.effects__preview');

let pristine = null;

const isTextFieldFocused = () =>
  document.activeElement === hashtagFieldElement ||
  document.activeElement === commentFieldElement;

const isValidType = (file) => {
  const fileName = file.name.toLowerCase();
  return FILE_TYPES.some((type) => fileName.endsWith(type));
};

const normalizeTags = (tagString) => tagString
  .trim()
  .split(' ')
  .filter(Boolean);

const hasValidTags = (value) =>
  normalizeTags(value).every((tag) => VALID_SYMBOLS.test(tag));

const hasValidCount = (value) =>
  normalizeTags(value).length <= MAX_HASHTAG_COUNT;

const hasUniqueTags = (value) => {
  const lowerCaseTags = normalizeTags(value).map((tag) => tag.toLowerCase());
  return lowerCaseTags.length === new Set(lowerCaseTags).size;
};

const hasValidComment = (value) => value.length <= MAX_COMMENT_LENGTH;

const createPristine = () => {
  const pristineInstance = new Pristine(formElement, {
    classTo: 'img-upload__field-wrapper',
    errorTextParent: 'img-upload__field-wrapper',
    errorTextClass: 'img-upload__field-wrapper--error',
  });

  pristineInstance.addValidator(
    hashtagFieldElement,
    hasValidTags,
    ErrorText.INVALID_PATTERN,
    ValidatorPriority.PATTERN,
    true
  );

  pristineInstance.addValidator(
    hashtagFieldElement,
    hasUniqueTags,
    ErrorText.NOT_UNIQUE,
    ValidatorPriority.UNIQUE,
    true
  );

  pristineInstance.addValidator(
    hashtagFieldElement,
    hasValidCount,
    ErrorText.INVALID_COUNT,
    ValidatorPriority.COUNT,
    true
  );

  pristineInstance.addValidator(
    commentFieldElement,
    hasValidComment,
    ErrorText.INVALID_COMMENT
  );

  return pristineInstance;
};

const destroyPristine = () => {
  if (pristine) {
    pristine.destroy();
    pristine = null;
  }

  formElement
    .querySelectorAll('.pristine-error')
    .forEach((errorElement) => errorElement.remove());
};

const blockSubmitButton = () => {
  submitButtonElement.disabled = true;
  submitButtonElement.textContent = SubmitButtonText.SENDING;
};

const unblockSubmitButton = () => {
  submitButtonElement.disabled = false;
  submitButtonElement.textContent = SubmitButtonText.IDLE;
};

const showModal = () => {
  destroyPristine();
  pristine = createPristine();
  overlayElement.classList.remove('hidden');
  bodyElement.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
};

const hideModal = () => {
  formElement.reset();
  resetScale();
  resetEffects();
  destroyPristine();
  overlayElement.classList.add('hidden');
  bodyElement.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
};

function onDocumentKeydown (evt) {
  if (isEscapeKey(evt) && !isTextFieldFocused() && !isMessageOpen()) {
    evt.preventDefault();
    hideModal();
  }
}

const onCancelButtonClick = () => {
  hideModal();
};

const onFileInputChange = () => {
  const file = fileFieldElement.files[0];

  if (file && isValidType(file)) {
    const fileUrl = URL.createObjectURL(file);
    photoPreviewElement.src = fileUrl;
    effectPreviewElements.forEach((previewElement) => {
      previewElement.style.backgroundImage = `url('${fileUrl}')`;
    });
  }

  showModal();
};

const onFormSubmit = (evt) => {
  evt.preventDefault();

  if (pristine.validate()) {
    blockSubmitButton();
    sendData(new FormData(evt.target))
      .then(() => {
        hideModal();
        showSuccessMessage();
      })
      .catch(() => {
        showErrorMessage();
      })
      .finally(() => {
        unblockSubmitButton();
      });
  }
};

const initUploadForm = () => {
  initScale();
  initEffects();
  fileFieldElement.addEventListener('change', onFileInputChange);
  cancelButtonElement.addEventListener('click', onCancelButtonClick);
  formElement.addEventListener('submit', onFormSubmit);
};

export { initUploadForm };
