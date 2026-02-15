# what's http client

http client is the official Http service on angular
it used to send http request to the backend
return observables
based on Rxjs

## problems with http client in UI Component

- Need to manage loading manually
- need to manage errors manually
- need to subscribe

# what's http resource

http resource built on the top of htt client
Uses signals
automatically tracks loading , errors ,
no manual subscription
