import { Component, effect, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-signal-basics',
  imports: [],
  template: `
    <!-- <h2>Basic Signal Example</h2>
    <p>Count: {{ count() }}</p>
    <button class="bg-red-500 p-1.5" (click)="increment()">Increment</button> -->
    <p>{{ price() }}</p>
  `,
})
export class SignalBasics {
  price = signal(10);

  constructor() {
    this.price.set(20);
    console.log(this.price());
  }
}

// signal its a reactive state , its value changed , and angular automatically now and update
