import { Presentation, Slide, TextElement, ImageElement, Background } from '../types';

export const minimalBackground: Background = { type: 'none' };
export const colorBackground: Background = { type: 'color', value: '#FF0000' };
export const imageBackground: Background = { type: 'image', value: 'background.jpg' };

export const minimalTextElement: TextElement = {
  id: 'text1',
  type: 'text',
  content: '',
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  fontFamily: 'Arial',
  fontSize: 0,
  color: '#000000'
};
export const textElement1: TextElement = {
  id: 'text1',
  type: 'text',
  content: 'First text element',
  x: 50,
  y: 50,
  width: 200,
  height: 100,
  fontFamily: 'Arial',
  fontSize: 24,
  color: '#FF0000'
};
export const textElement2: TextElement = {
  id: 'text2',
  type: 'text',
  content: 'Second text element',
  x: 100,
  y: 150,
  width: 150,
  height: 80,
  fontFamily: 'Times New Roman',
  fontSize: 18,
  color: '#00FF00'
};
export const minimalImageElement: ImageElement = {
  id: 'img1',
  type: 'image',
  src: '',
  x: 0,
  y: 0,
  width: 0,
  height: 0
};
export const imageElement1: ImageElement = {
  id: 'img1',
  type: 'image',
  src: 'image1.png',
  x: 200,
  y: 100,
  width: 300,
  height: 200
};
export const imageElement2: ImageElement = {
  id: 'img2',
  type: 'image',
  src: 'image2.jpg',
  x: 150,
  y: 250,
  width: 250,
  height: 150
};

export const minimalSlide: Slide = {
  id: 'slide1',
  background: minimalBackground,
  elements: []
};

export const slide1: Slide = {
  id: 'slide1',
  background: colorBackground,
  elements: [textElement1, imageElement1]
};
export const slide2: Slide = {
  id: 'slide2',
  background: imageBackground,
  elements: [textElement2, imageElement2]
};

export const minimalPresentation: Presentation = {
  title: '',
  slides: []
};

export const maximalPresentation: Presentation = {
  title: 'Maximal Presentation',
  slides: [slide1, slide2]
};











