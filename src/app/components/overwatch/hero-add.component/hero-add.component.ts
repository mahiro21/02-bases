import { ChangeDetectionStrategy, Component, signal, input, Output, output } from '@angular/core';
import { Character } from '../../../interfaces/character.interface';

@Component({
  selector: 'overwatch-hero-add',
  imports: [],
  templateUrl: './hero-add.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroAddComponent {

  formName = input.required();
  newCharacter = output<Character>();

  characterForm = signal<Character>({
    id: Math.floor(Math.random()) * 1000,
    name: '',
    role: ''
  });

  addCharacter() {

    if (
      (this.characterForm().name === '' || this.characterForm().name === undefined) ||
      (Number.isNaN(this.characterForm().health) || this.characterForm().health === undefined) ||
      (Number.isNaN(this.characterForm().armor) || this.characterForm().armor === undefined) ||
      (this.characterForm().role === '' || this.characterForm().role === undefined) ||
      (Number.isNaN(this.characterForm().currentHP) || this.characterForm().currentHP === undefined)
    ) {
      console.log(this.characterForm())
      console.log('Error - Faltan campos')
    } else {
      console.log('new hero:')
      console.log(this.characterForm());

      this.newCharacter.emit(this.characterForm());
      this.resetFields();
    }
  }

  resetFields() {
    this.characterForm.set(
      {
        // id: this.characters().length + 1,
        id: Math.floor(Math.random()) * 1000,
        name: '',
        health: undefined,
        armor: undefined,
        role: '',
        currentHP: undefined
      });
  }
}
