import { effect, Injectable, signal } from '@angular/core';
import { Character } from '../interfaces/character.interface';

const loadFromLocalStorage = (): Character[] => {
  const characters = localStorage.getItem('Heroes');
  return characters ? JSON.parse(characters) : [];
}


@Injectable({ providedIn: 'root' })
export class OverwatchService {


  characters = signal<Character[]>(loadFromLocalStorage());

  saveToLocalStorage = effect(() => {
    // console.log(`Heroes count ${this.characters().length}`);
    localStorage.setItem('Heroes', JSON.stringify(this.characters()));
  });

  addCharacter(character: Character) {
    this.characters.update(lista => [...lista, character]);
  }

}
