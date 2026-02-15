import { httpResource } from '@angular/common/http';
import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-http-resource',
  imports: [],
  template: ``,
})
export class HttpResource {
  httpRes = inject(httpResource);

  users = httpResource(() => ({
    url: 'http:://api/....',
    method: 'GET',
    headers: {
      'x-xxxx': 'true',
    },
  }));
}
