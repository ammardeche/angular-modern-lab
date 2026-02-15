import { Component, signal } from '@angular/core';
import { email, form, FormField, required } from '@angular/forms/signals';

interface LoginData {
  email: string;
  password: string;
}
@Component({
  selector: 'app-signal-forms',
  imports: [FormField],
  template: `
    <input type="email" [formField]="loginForm.email" />
    <input type="password" [formField]="loginForm.password" />
    @if (loginForm.email().touched() && loginForm.email().invalid()) {
      @for (err of loginForm.email().errors(); track err) {
        <p>{{ err.message }}</p>
      }
    }
    <p>{{ loginForm.email().value() }}</p>
  `,
})
export class SignalForms {
  loginModel = signal<LoginData>({
    email: '',
    password: '',
  });

  loginForm = form(this.loginModel, (path) => {
    (required(path.email, { message: 'please you have to fill the input' }),
      email(path.email, { message: 'email form invalid ' }));
  });

  constructor() {
    this.loginForm.email;
  }
}
