import { Component, computed, OnInit, Signal, signal, WritableSignal } from '@angular/core';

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
  // computed signal depends on another signal and angular updates it automatically  when their dependencies change
  count: WritableSignal<number> = signal(100);

  DoubleCount: Signal<number> = computed(() => this.count() * 2);
}
