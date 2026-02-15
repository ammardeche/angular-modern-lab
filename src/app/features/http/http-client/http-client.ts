import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-http-client',
  imports: [],
  template: ``,
})
export class HttpClient {
  private http = inject(HttpClient);

  // users$ = this.http.get<User []>('https://jsonplaceholder.typicode.com/users');
}
