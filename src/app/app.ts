// src/app/app.component.ts
import { Component } from '@angular/core';
import { RegistrationWizardComponent } from './registration-wizard/registration-wizard';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RegistrationWizardComponent], // ⚠️ IMPORTANTE: se registra aquí
  template: `
    <app-registration-wizard></app-registration-wizard>
  `,
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
    }
  `]
})
export class AppComponent {
}