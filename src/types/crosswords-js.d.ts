declare module 'crosswords-js' {
  export interface CrosswordDefinition {
    width: number;
    height: number;
    acrossClues?: Array<{
      x: number;
      y: number;
      clue: string;
    }>;
    downClues?: Array<{
      x: number;
      y: number;
      clue: string;
    }>;
    entries?: Array<{
      number: number;
      across: boolean;
      clue: string;
      answer: string;
      position: {
        x: number;
        y: number;
      };
    }>;
  }

  export interface CrosswordModel {
    [key: string]: any;
  }

  export function compileCrossword(definition: CrosswordDefinition): CrosswordModel;
  
  export function newCrosswordController(
    model: CrosswordModel,
    gridParent: HTMLElement,
    cluesParent: HTMLElement
  ): any;
}

declare module 'crosswords-js/dist/crosswords.css';
