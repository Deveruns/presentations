import { Presentation, Slide, Element, Background } from './types';

export function changePresentationTitle(presentation: Presentation, newTitle: string): Presentation {
  return {
    ...presentation,
    title: newTitle
  };
}

export function addSlide(presentation: Presentation, slide: Slide): Presentation {
  return {
    ...presentation,
    slides: [...presentation.slides, slide]
  };
}

export function removeSlide(presentation: Presentation, slideId: string): Presentation {
  return {
    ...presentation,
    slides: presentation.slides.filter(slide => slide.id !== slideId)
  };
}

export function moveSlide(presentation: Presentation, slideId: string, newIndex: number): Presentation {
  const slides = [...presentation.slides];
  const slideIndex = slides.findIndex(s => s.id === slideId);
  
  if (slideIndex === -1 || newIndex < 0 || newIndex >= slides.length) {
    return presentation;
  }
  
  const [movedSlide] = slides.splice(slideIndex, 1);
  slides.splice(newIndex, 0, movedSlide);
  
  return {
    ...presentation,
    slides
  };
}

export function addElementToSlide(presentation: Presentation, slideId: string, element: Element): Presentation {
  return {
    ...presentation,
    slides: presentation.slides.map(slide => 
      slide.id === slideId
        ? { ...slide, elements: [...slide.elements, element] }
        : slide
    )
  };
}

export function removeElementFromSlide(presentation: Presentation, slideId: string, elementId: string): Presentation {
  return {
    ...presentation,
    slides: presentation.slides.map(slide =>
      slide.id === slideId
        ? { ...slide, elements: slide.elements.filter(el => el.id !== elementId) }
        : slide
    )
  };
}

export function moveElement(presentation: Presentation, slideId: string, elementId: string, newX: number, newY: number): Presentation {
  return {
    ...presentation,
    slides: presentation.slides.map(slide =>
      slide.id === slideId
        ? {
            ...slide,
            elements: slide.elements.map(element =>
              element.id === elementId
                ? { ...element, x: newX, y: newY }
                : element
            )
          }
        : slide
    )
  };
}

export function resizeElement(presentation: Presentation, slideId: string, elementId: string, newWidth: number, newHeight: number): Presentation {
  return {
    ...presentation,
    slides: presentation.slides.map(slide =>
      slide.id === slideId
        ? {
            ...slide,
            elements: slide.elements.map(element =>
              element.id === elementId
                ? { ...element, width: newWidth, height: newHeight }
                : element
            )
          }
        : slide
    )
  };
}

export function changeTextContent(presentation: Presentation, slideId: string, elementId: string, newContent: string): Presentation {
  return {
    ...presentation,
    slides: presentation.slides.map(slide =>
      slide.id === slideId
        ? {
            ...slide,
            elements: slide.elements.map(element =>
              element.id === elementId && element.type === 'text'
                ? { ...element, content: newContent }
                : element
            )
          }
        : slide
    )
  };
}

export function changeTextSize(presentation: Presentation, slideId: string, elementId: string, newFontSize: number): Presentation {
  return {
    ...presentation,
    slides: presentation.slides.map(slide =>
      slide.id === slideId
        ? {
            ...slide,
            elements: slide.elements.map(element =>
              element.id === elementId && element.type === 'text'
                ? { ...element, fontSize: newFontSize }
                : element
            )
          }
        : slide
    )
  };
}

export function changeTextFontFamily(presentation: Presentation, slideId: string, elementId: string, newFontFamily: string): Presentation {
  return {
    ...presentation,
    slides: presentation.slides.map(slide =>
      slide.id === slideId
        ? {
            ...slide,
            elements: slide.elements.map(element =>
              element.id === elementId && element.type === 'text'
                ? { ...element, fontFamily: newFontFamily }
                : element
            )
          }
        : slide
    )
  };
}

export function changeSlideBackground(presentation: Presentation, slideId: string, background: Background): Presentation {
  return {
    ...presentation,
    slides: presentation.slides.map(slide =>
      slide.id === slideId
        ? { ...slide, background }
        : slide
    )
  };
}