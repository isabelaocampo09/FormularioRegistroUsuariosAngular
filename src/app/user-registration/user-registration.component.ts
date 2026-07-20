import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { passwordMatchValidator } from '../validators/password-match.validator';
import { noWhitespaceValidator } from '../validators/no-whitespace.validator';

type PasswordStrength = 'debil' | 'media' | 'fuerte' | '';

interface RegistrationSummary {
  fullName: string;
  email: string;
  username: string;
  age: number;
}

@Component({
  selector: 'app-user-registration',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-registration.component.html',
  styleUrl: './user-registration.component.css'
})
export class UserRegistrationComponent {
  registrationForm: FormGroup;

  submitted = false;
  summary: RegistrationSummary | null = null;

  showPassword = false;
  showConfirmPassword = false;

  constructor(private fb: FormBuilder) {
    this.registrationForm = this.fb.group(
      {
        fullName: ['', [Validators.required, Validators.minLength(3)]],
        email: ['', [Validators.required, Validators.email]],
        username: [
          '',
          [
            Validators.required,
            Validators.pattern(/^[a-zA-Z0-9_]+$/),
            noWhitespaceValidator
          ]
        ],
        password: ['', [Validators.required, Validators.minLength(8)]],
        confirmPassword: ['', [Validators.required]],
        age: [
          null,
          [Validators.required, Validators.min(15), Validators.max(90)]
        ],
        acceptTerms: [false, [Validators.requiredTrue]]
      },
      {
        validators: [passwordMatchValidator('password', 'confirmPassword')]
      }
    );
  }

  // --- Getters de conveniencia para la plantilla ---

  get fullName() {
    return this.registrationForm.get('fullName');
  }
  get email() {
    return this.registrationForm.get('email');
  }
  get username() {
    return this.registrationForm.get('username');
  }
  get password() {
    return this.registrationForm.get('password');
  }
  get confirmPassword() {
    return this.registrationForm.get('confirmPassword');
  }
  get age() {
    return this.registrationForm.get('age');
  }
  get acceptTerms() {
    return this.registrationForm.get('acceptTerms');
  }

  /** Indica si un control debe mostrar sus mensajes de error. */
  shouldShowError(controlName: string): boolean {
    const control = this.registrationForm.get(controlName);
    if (!control) return false;
    return control.invalid && (control.touched || control.dirty);
  }

  /** Fortaleza de la contraseña según su composición (requisito opcional). */
  get passwordStrength(): PasswordStrength {
    const value: string = this.password?.value ?? '';
    if (!value) return '';

    let score = 0;
    if (value.length >= 8) score++;
    if (value.length >= 12) score++;
    if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score++;
    if (/\d/.test(value)) score++;
    if (/[^A-Za-z0-9]/.test(value)) score++;

    if (score <= 2) return 'debil';
    if (score <= 3) return 'media';
    return 'fuerte';
  }

  get passwordStrengthLabel(): string {
    const map: Record<PasswordStrength, string> = {
      debil: 'Débil',
      media: 'Media',
      fuerte: 'Fuerte',
      '': ''
    };
    return map[this.passwordStrength];
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPasswordVisibility(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  onSubmit(): void {
    if (this.registrationForm.invalid) {
      // Marcamos todo como tocado para que se muestren todos los errores
      this.registrationForm.markAllAsTouched();
      return;
    }

    const { fullName, email, username, age } = this.registrationForm.value;

    // El resumen nunca incluye la contraseña, tal como exige el enunciado.
    this.summary = { fullName, email, username, age };
    this.submitted = true;

    // Requisito opcional: deshabilitar y limpiar el formulario tras el envío exitoso.
    this.registrationForm.reset();
    this.registrationForm.disable();
  }

  /** Permite iniciar un nuevo registro después de ver el resumen. */
  startNewRegistration(): void {
    this.submitted = false;
    this.summary = null;
    this.registrationForm.enable();
    this.registrationForm.reset();
  }
}
