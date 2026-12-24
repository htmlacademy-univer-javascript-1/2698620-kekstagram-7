const ALERT_SHOW_TIME = 5000;
const DEFAULT_DEBOUNCE_DELAY = 500;

const ALERT_STYLE = {
  zIndex: '100',
  position: 'fixed',
  left: '0',
  top: '0',
  right: '0',
  padding: '10px 3px',
  fontSize: '30px',
  textAlign: 'center',
  backgroundColor: 'red',
};

const bodyElement = document.querySelector('body');

const isEscapeKey = (evt) => evt.key === 'Escape';

const showAlert = (message) => {
  const alertContainerElement = document.createElement('div');
  alertContainerElement.classList.add('data-error');
  Object.assign(alertContainerElement.style, ALERT_STYLE);
  alertContainerElement.textContent = message;

  bodyElement.append(alertContainerElement);

  setTimeout(() => {
    alertContainerElement.remove();
  }, ALERT_SHOW_TIME);
};

const debounce = (callback, timeoutDelay = DEFAULT_DEBOUNCE_DELAY) => {
  let timeoutId;

  return (...rest) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...rest), timeoutDelay);
  };
};

export { isEscapeKey, showAlert, debounce };
