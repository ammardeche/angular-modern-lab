import { Routes } from '@angular/router';
import { SignalBasics } from './features/signals/signal-basics/signal-basics';
import { linkedSignal } from '@angular/core';
import { LinkedSignal } from './features/signals/linked-signal/linked-signal';
import { SignalForms } from './features/forms/signal-forms/signal-forms';

export const routes: Routes = [
  { path: 'signal', component: SignalBasics },
  { path: 'linked-signal', component: LinkedSignal },
  { path: 'signal-forms', component: SignalForms },
];
