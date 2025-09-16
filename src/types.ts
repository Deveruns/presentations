export type Background = 
  { type: 'color'; value: string }
  | { type: 'image'; value: string }
  | { type: 'none' };

export type TextElement = {
  id: string; 
  type: 'text';
  content: string;
  x: number;
  y: number; 
  width: number;
  height: number;
  fontFamily: string;
  fontSize: number;
  color: string; 
};

export type ImageElement = {
  id: string;
  type: 'image';
  src: string;
  x: number;
  y: number
  width: number;
  height: number;
};

export type Element = TextElement | ImageElement;

export type Slide = {
  id: string;
  background: Background;
  elements: Element[];
};

export type SlidesCollection = Slide[];

export type Presentation = {
  title: string;
  slides: SlidesCollection;
};

export type Selection = {
  slideId: string | null;
  elementsIds: string[];
};