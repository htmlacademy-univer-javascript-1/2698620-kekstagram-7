const EFFECTS = {
  none: {
    style: 'none',
    min: 0,
    max: 100,
    step: 1,
    unit: '',
  },
  chrome: {
    style: 'grayscale',
    min: 0,
    max: 1,
    step: 0.1,
    unit: '',
  },
  sepia: {
    style: 'sepia',
    min: 0,
    max: 1,
    step: 0.1,
    unit: '',
  },
  marvin: {
    style: 'invert',
    min: 0,
    max: 100,
    step: 1,
    unit: '%',
  },
  phobos: {
    style: 'blur',
    min: 0,
    max: 3,
    step: 0.1,
    unit: 'px',
  },
  heat: {
    style: 'brightness',
    min: 1,
    max: 3,
    step: 0.1,
    unit: '',
  },
};

const imageElement = document.querySelector('.img-upload__preview img');
const effectsListElement = document.querySelector('.effects__list');
const sliderContainerElement = document.querySelector('.img-upload__effect-level');
const sliderElement = document.querySelector('.effect-level__slider');
const effectLevelElement = document.querySelector('.effect-level__value');

let currentEffect = EFFECTS.none;

const onSliderUpdate = () => {
  const sliderValue = sliderElement.noUiSlider.get();

  if (currentEffect === EFFECTS.none) {
    imageElement.style.filter = '';
    effectLevelElement.value = '';
    return;
  }

  imageElement.style.filter = `${currentEffect.style}(${sliderValue}${currentEffect.unit})`;
  effectLevelElement.value = sliderValue;
};

const updateSlider = () => {
  if (currentEffect === EFFECTS.none) {
    sliderContainerElement.classList.add('hidden');
    imageElement.style.filter = '';
    effectLevelElement.value = '';
    return;
  }

  sliderContainerElement.classList.remove('hidden');
  sliderElement.noUiSlider.updateOptions({
    range: {
      min: currentEffect.min,
      max: currentEffect.max,
    },
    start: currentEffect.max,
    step: currentEffect.step,
  });
};

const onEffectsListChange = (evt) => {
  if (!evt.target.classList.contains('effects__radio')) {
    return;
  }

  currentEffect = EFFECTS[evt.target.value];
  updateSlider();
};

const resetEffects = () => {
  currentEffect = EFFECTS.none;
  updateSlider();
};

const initEffects = () => {
  noUiSlider.create(sliderElement, {
    range: {
      min: EFFECTS.none.min,
      max: EFFECTS.none.max,
    },
    start: EFFECTS.none.max,
    step: EFFECTS.none.step,
    connect: 'lower',
    format: {
      to: (value) => {
        if (Number.isInteger(value)) {
          return value.toFixed(0);
        }
        return value.toFixed(1);
      },
      from: (value) => parseFloat(value),
    },
  });

  sliderContainerElement.classList.add('hidden');
  effectsListElement.addEventListener('change', onEffectsListChange);
  sliderElement.noUiSlider.on('update', onSliderUpdate);
};

export { initEffects, resetEffects };
