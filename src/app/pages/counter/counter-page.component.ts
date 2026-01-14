import { Component, signal } from "@angular/core";

@Component({
  templateUrl: 'counter-page.component.html',
  styles: `
  button {
    padding: 5px;
    margin: 5px 10px;
    width: 75px;
  }
  `
})
export class CounterPageComponent {

  counter = 10;
  counterSignal = signal(10);

  constructor(){
    setInterval(() => {
      this.isncriseByOne(1);

    },2000)
  }

  isncriseByOne(value: number) {
    this.counter += value;
    this.counterSignal.update(currentValue => currentValue + value);


  }

  resetCounter(){
    this.counter = 0;
    this.counterSignal.set(0);
  }

}
