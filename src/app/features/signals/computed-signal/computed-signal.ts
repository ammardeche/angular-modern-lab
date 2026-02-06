import { Component, computed, Signal, signal, WritableSignal } from '@angular/core';

@Component({
  selector: 'app-computed-signal',
  imports: [],
  template: `
    <h2>Computed Signal</h2>
    <p>{{ count() }}</p>
    <button (click)="DoubleCount()">increase</button>
  `,
})
export class ComputedSignal {
  // computed signal are read-only signals that derive their value from other signals

  count: WritableSignal<number> = signal(0);
  DoubleCount: Signal<number> = computed(() => this.count() + 1);

  /* the doubleCount depends on the count value whenever the count value updates

    Angular knows that doubleCounts need to update 
   
   */
}
