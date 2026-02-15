import { Component, effect, Signal, signal } from '@angular/core';

@Component({
  selector: 'app-effect-signal',
  imports: [],
  template: ``,
})
export class EffectSignal {
  // its a reactive callback function that watch signals and excute code whenever their value change
  count = signal<number>(0);
  currentUser = signal<string>('John');

  constructor() {
    effect(() => {
      console.log(`current suer ${this.currentUser()} , the value of count is ${this.count()}`);
    });
  }
}
