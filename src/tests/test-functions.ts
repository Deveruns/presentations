import {
  changePresentationTitle,
  addSlide,
  removeSlide,
  moveSlide,
  addElementToSlide,
  removeElementFromSlide,
  moveElement,
  resizeElement,
  changeTextContent,
  changeTextSize,
  changeTextFontFamily,
  changeSlideBackground
} from '../functions.js';

import {
  minimalPresentation,
  maximalPresentation,
  minimalSlide,
  slide1,
  slide2,
  minimalTextElement,
  minimalImageElement,
  textElement1,
  imageElement1,
  colorBackground,
  imageBackground
} from './test-data.js';

let testPres1 = changePresentationTitle(minimalPresentation, 'New Minimal Title');
console.log(`   `, minimalPresentation.title, ' Переименовано в ', testPres1.title);
let testPres2 = maximalPresentation;

testPres1 = addSlide(maximalPresentation, slide1);
console.log('   Добавление слайда ', testPres2.slides.length);

testPres1 = removeSlide(maximalPresentation, 'slide1');
console.log('   Удаление слайда', testPres2.slides.length);