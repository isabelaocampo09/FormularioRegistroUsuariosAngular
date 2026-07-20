import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Validador personalizado a nivel de campo.
 * Verifica que el valor no contenga espacios en blanco (ni al inicio,
 * al final, ni en medio del texto). Útil para nombres de usuario.
 */
export const noWhitespaceValidator: ValidatorFn = (
  control: AbstractControl
): ValidationErrors | null => {
  const value = control.value as string | null;

  if (!value) {
    return null; // dejamos que `required` maneje el caso vacío
  }

  const hasWhitespace = /\s/.test(value);
  return hasWhitespace ? { whitespace: true } : null;
};
