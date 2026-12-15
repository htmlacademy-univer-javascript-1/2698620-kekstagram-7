import { isEscapeKey } from './util.js';

const MESSAGE_Z_INDEX = '100';

const bodyElement = document.querySelector('body');
const successTemplateElement = document.querySelector('#success')
  .content
  .querySelector('.success');
const errorTemplateElement = document.querySelector('#error')
  .content
  .querySelector('.error');

let activeMessageElement = null;

const isMessageOpen = () => activeMessageElement !== null;

const onDocumentKeydown = (evt) => {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    hideMessage();
  }
};

const onBodyClick = (evt) => {
  if (evt.target === activeMessageElement) {
    hideMessage();
  }
};

const onCloseButtonClick = () => {
  hideMessage();
};

function hideMessage () {
  activeMessageElement.remove();
  activeMessageElement = null;
  document.removeEventListener('keydown', onDocumentKeydown);
  bodyElement.removeEventListener('click', onBodyClick);
}

const showMessage = (templateElement, closeButtonSelector) => {
  const messageElement = templateElement.cloneNode(true);
  const closeButtonElement = messageElement.querySelector(closeButtonSelector);

  messageElement.style.zIndex = MESSAGE_Z_INDEX;
  activeMessageElement = messageElement;
  closeButtonElement.addEventListener('click', onCloseButtonClick);
  document.addEventListener('keydown', onDocumentKeydown);
  bodyElement.addEventListener('click', onBodyClick);

  bodyElement.append(messageElement);
};

const showSuccessMessage = () => {
  showMessage(successTemplateElement, '.success__button');
};

const showErrorMessage = () => {
  showMessage(errorTemplateElement, '.error__button');
};

export { isMessageOpen, showSuccessMessage, showErrorMessage };
