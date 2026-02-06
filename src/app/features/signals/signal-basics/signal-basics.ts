import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-signal-basics',
  imports: [],
  template: `
    <h2>Basic Signal Example</h2>
    <p>Count: {{ count() }}</p>
    <button (click)="increment()">Increment</button>
  `,
})
export class SignalBasics {
  //  ----- First part -------

  // define a signal to hold the count value
  count = signal(0);

  /* if you want to change the value of a signal , you have to use the set method or update method */

  // change the value of the count signal

  // set method
  setNewValue = () => this.count.set(10);
  // update method
  increment = () => this.count.update((currentValue) => currentValue + 1);

  // ----- Second part -------

  // you have also another option to make your signal readonly by using the readonly method

  private readonly _value = signal(0);

  readonly value = this._value.asReadonly();

  /*
  - in this case , you cannot change the value of the signal
  */
}
