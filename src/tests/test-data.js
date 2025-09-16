"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.maximalPresentation = exports.minimalPresentation = exports.slide2 = exports.slide1 = exports.minimalSlide = exports.imageElement2 = exports.imageElement1 = exports.minimalImageElement = exports.textElement2 = exports.textElement1 = exports.minimalTextElement = exports.imageBackground = exports.colorBackground = exports.minimalBackground = void 0;
exports.minimalBackground = { type: 'none' };
exports.colorBackground = { type: 'color', value: '#FF0000' };
exports.imageBackground = { type: 'image', value: 'background.jpg' };
exports.minimalTextElement = {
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
exports.textElement1 = {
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
exports.textElement2 = {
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
exports.minimalImageElement = {
    id: 'img1',
    type: 'image',
    src: '',
    x: 0,
    y: 0,
    width: 0,
    height: 0
};
exports.imageElement1 = {
    id: 'img1',
    type: 'image',
    src: 'image1.png',
    x: 200,
    y: 100,
    width: 300,
    height: 200
};
exports.imageElement2 = {
    id: 'img2',
    type: 'image',
    src: 'image2.jpg',
    x: 150,
    y: 250,
    width: 250,
    height: 150
};
exports.minimalSlide = {
    id: 'slide1',
    background: exports.minimalBackground,
    elements: []
};
exports.slide1 = {
    id: 'slide1',
    background: exports.colorBackground,
    elements: [exports.textElement1, exports.imageElement1]
};
exports.slide2 = {
    id: 'slide2',
    background: exports.imageBackground,
    elements: [exports.textElement2, exports.imageElement2]
};
exports.minimalPresentation = {
    title: '',
    slides: []
};
exports.maximalPresentation = {
    title: 'Maximal Presentation',
    slides: [exports.slide1, exports.slide2]
};
