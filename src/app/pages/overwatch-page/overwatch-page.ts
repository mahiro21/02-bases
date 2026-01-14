import { Component, signal } from '@angular/core';

interface CharacterInterface {
  id: number;
  name: string;
  health: number;
  armor: number;
  role: string;
  currentHP: number;
}

@Component({
  selector: 'overwatch-page',
  imports: [],
  templateUrl: './overwatch-page.html',
})
export class OverwatchPageComponent {




  characters = signal<CharacterInterface[]>([
    { id: 1, name: 'Tracer', health: 175, armor: 0, role: 'Damage', currentHP: 50 },
    { id: 2, name: 'D.va', health: 175, armor: 0, role: 'Tank', currentHP: 175 },
    { id: 3, name: 'D.va\'s mech', health: 375, armor: 325, role: 'Tank', currentHP: 275 },
    { id: 4, name: 'Juno', health: 75, armor: 150, role: 'Support', currentHP: 145 },
    { id: 5, name: 'Mercy', health: 225, armor: 0, role: 'Support', currentHP: 210 },
    { id: 6, name: 'Mauga', health: 575, armor: 150, role: 'Tank', currentHP: 430 },
  ]);

  newCharacter = signal<CharacterInterface>({
    id: this.characters().length + 1,
    name: 'Soldad 76',
    health: 250,
    armor: 0,
    role: 'Damage',
    currentHP: 100
  });

  addCharacter() {

    const recluta: CharacterInterface = this.newCharacter();

    if (
      (recluta.name === '' || recluta.name === undefined) ||
      (Number.isNaN(recluta.health) || recluta.health === undefined) ||
      (Number.isNaN(recluta.armor) || recluta.armor === undefined) ||
      (recluta.role === '' || recluta.role === undefined) ||
      (Number.isNaN(recluta.currentHP) || recluta.currentHP === undefined)
    ) {

      console.log('Error - Faltan campos')
    } else {
      this.characters.update((list) => [...list, recluta]);
      console.log(recluta)
      this.resetFields();
    }
  }

  resetFields() {
    this.newCharacter.set(
      {
        id: this.characters().length + 1,
        name: '',
        health: 0,
        armor: 0,
        role: '',
        currentHP: 0
      });

      console.log(this.characters())

  }
}
