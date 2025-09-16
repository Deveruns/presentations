"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.changePresentationTitle = changePresentationTitle;
exports.addSlide = addSlide;
exports.removeSlide = removeSlide;
exports.moveSlide = moveSlide;
exports.addElementToSlide = addElementToSlide;
exports.removeElementFromSlide = removeElementFromSlide;
exports.moveElement = moveElement;
exports.resizeElement = resizeElement;
exports.changeTextContent = changeTextContent;
exports.changeTextSize = changeTextSize;
exports.changeTextFontFamily = changeTextFontFamily;
exports.changeSlideBackground = changeSlideBackground;
function changePresentationTitle(presentation, newTitle) {
    return __assign(__assign({}, presentation), { title: newTitle });
}
function addSlide(presentation, slide) {
    return __assign(__assign({}, presentation), { slides: __spreadArray(__spreadArray([], presentation.slides, true), [slide], false) });
}
function removeSlide(presentation, slideId) {
    return __assign(__assign({}, presentation), { slides: presentation.slides.filter(function (slide) { return slide.id !== slideId; }) });
}
function moveSlide(presentation, slideId, newIndex) {
    var slides = __spreadArray([], presentation.slides, true);
    var slideIndex = slides.findIndex(function (s) { return s.id === slideId; });
    if (slideIndex === -1 || newIndex < 0 || newIndex >= slides.length) {
        return presentation;
    }
    var movedSlide = slides.splice(slideIndex, 1)[0];
    slides.splice(newIndex, 0, movedSlide);
    return __assign(__assign({}, presentation), { slides: slides });
}
function addElementToSlide(presentation, slideId, element) {
    return __assign(__assign({}, presentation), { slides: presentation.slides.map(function (slide) {
            return slide.id === slideId
                ? __assign(__assign({}, slide), { elements: __spreadArray(__spreadArray([], slide.elements, true), [element], false) }) : slide;
        }) });
}
function removeElementFromSlide(presentation, slideId, elementId) {
    return __assign(__assign({}, presentation), { slides: presentation.slides.map(function (slide) {
            return slide.id === slideId
                ? __assign(__assign({}, slide), { elements: slide.elements.filter(function (el) { return el.id !== elementId; }) }) : slide;
        }) });
}
function moveElement(presentation, slideId, elementId, newX, newY) {
    return __assign(__assign({}, presentation), { slides: presentation.slides.map(function (slide) {
            return slide.id === slideId
                ? __assign(__assign({}, slide), { elements: slide.elements.map(function (element) {
                        return element.id === elementId
                            ? __assign(__assign({}, element), { x: newX, y: newY }) : element;
                    }) }) : slide;
        }) });
}
function resizeElement(presentation, slideId, elementId, newWidth, newHeight) {
    return __assign(__assign({}, presentation), { slides: presentation.slides.map(function (slide) {
            return slide.id === slideId
                ? __assign(__assign({}, slide), { elements: slide.elements.map(function (element) {
                        return element.id === elementId
                            ? __assign(__assign({}, element), { width: newWidth, height: newHeight }) : element;
                    }) }) : slide;
        }) });
}
function changeTextContent(presentation, slideId, elementId, newContent) {
    return __assign(__assign({}, presentation), { slides: presentation.slides.map(function (slide) {
            return slide.id === slideId
                ? __assign(__assign({}, slide), { elements: slide.elements.map(function (element) {
                        return element.id === elementId && element.type === 'text'
                            ? __assign(__assign({}, element), { content: newContent }) : element;
                    }) }) : slide;
        }) });
}
function changeTextSize(presentation, slideId, elementId, newFontSize) {
    return __assign(__assign({}, presentation), { slides: presentation.slides.map(function (slide) {
            return slide.id === slideId
                ? __assign(__assign({}, slide), { elements: slide.elements.map(function (element) {
                        return element.id === elementId && element.type === 'text'
                            ? __assign(__assign({}, element), { fontSize: newFontSize }) : element;
                    }) }) : slide;
        }) });
}
function changeTextFontFamily(presentation, slideId, elementId, newFontFamily) {
    return __assign(__assign({}, presentation), { slides: presentation.slides.map(function (slide) {
            return slide.id === slideId
                ? __assign(__assign({}, slide), { elements: slide.elements.map(function (element) {
                        return element.id === elementId && element.type === 'text'
                            ? __assign(__assign({}, element), { fontFamily: newFontFamily }) : element;
                    }) }) : slide;
        }) });
}
function changeSlideBackground(presentation, slideId, background) {
    return __assign(__assign({}, presentation), { slides: presentation.slides.map(function (slide) {
            return slide.id === slideId
                ? __assign(__assign({}, slide), { background: background }) : slide;
        }) });
}
