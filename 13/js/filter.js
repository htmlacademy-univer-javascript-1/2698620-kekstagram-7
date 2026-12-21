const RANDOM_PICTURES_COUNT = 10;
const RANDOM_SORT_THRESHOLD = 0.5;
const ACTIVE_BUTTON_CLASS = 'img-filters__button--active';

const Filter = {
  DEFAULT: 'filter-default',
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed',
};

const filterContainerElement = document.querySelector('.img-filters');
const filterFormElement = filterContainerElement
  .querySelector('.img-filters__form');

const sortRandomly = () => Math.random() - RANDOM_SORT_THRESHOLD;

const sortByComments = (pictureA, pictureB) =>
  pictureB.comments.length - pictureA.comments.length;

const getFilteredPictures = (pictures, currentFilter) => {
  switch (currentFilter) {
    case Filter.RANDOM:
      return pictures.slice().sort(sortRandomly)
        .slice(0, RANDOM_PICTURES_COUNT);
    case Filter.DISCUSSED:
      return pictures.slice().sort(sortByComments);
    default:
      return pictures.slice();
  }
};

const initFilters = (loadedPictures, onFilterChange) => {
  const pictures = loadedPictures.slice();
  let activeButtonElement = filterFormElement
    .querySelector(`.${ACTIVE_BUTTON_CLASS}`);

  filterContainerElement.classList.remove('img-filters--inactive');

  const onFilterFormClick = (evt) => {
    const clickedButtonElement = evt.target.closest('.img-filters__button');

    if (!clickedButtonElement || clickedButtonElement === activeButtonElement) {
      return;
    }

    activeButtonElement.classList.remove(ACTIVE_BUTTON_CLASS);
    clickedButtonElement.classList.add(ACTIVE_BUTTON_CLASS);
    activeButtonElement = clickedButtonElement;

    onFilterChange(getFilteredPictures(pictures, activeButtonElement.id));
  };

  filterFormElement.addEventListener('click', onFilterFormClick);
};

export { initFilters };
