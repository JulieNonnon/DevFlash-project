// This file contains the data for the flashcards used in the application.

// A DevFlash flashcard owns these 5 properties : id, category, definition, methodName, mdnUrl, and each owns this type : number, string, string, string, string respectively.
export interface Flashcard {
  id: number;
  category: string;
  methodName: string;
  definition: string;
  mdnUrl: string;
}

// The flashcards array contains all the flashcards used in the application, each flashcard is an object that follows the Flashcard interface.
export const flashcards: Flashcard[] = [
  {
    id: 1,
    category: 'array',
    methodName: 'push',
    definition:
      "Une méthode qui ajoute un ou plusieurs éléments à la fin d'un tableau et retourne sa nouvelle longueur.",
    mdnUrl: 'https://developer.mozilla.org/...',
  },
  {
    id: 2,
    category: 'array',
    methodName: 'pop',
    definition: "Une méthode qui supprime le dernier élément d'un tableau et retourne cet élément.",
    mdnUrl: 'https://developer.mozilla.org/...',
  },
];
