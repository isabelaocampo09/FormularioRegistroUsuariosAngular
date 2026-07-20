import { Component } from '@angular/core';
import { UserRegistrationComponent } from './user-registration/user-registration.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [UserRegistrationComponent],
  template: `<app-user-registration></app-user-registration>`
})
export class AppComponent {}
