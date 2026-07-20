import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Validador de grupo (cross-field) reutilizable.
 * Compara los valores de dos controles del mismo FormGroup y,
 * si no coinciden, marca un error `passwordMismatch` en el control
 * de confirmación (para poder mostrar el mensaje justo debajo de ese campo).
 *
 * @param passwordKey nombre del control con la contraseña original
 * @param confirmPasswordKey nombre del control con la confirmación
 */
export function passwordMatchValidator(
  passwordKey: string,
  confirmPasswordKey: string
): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    const passwordControl = group.get(passwordKey);
    const confirmControl = group.get(confirmPasswordKey);

    if (!passwordControl || !confirmControl) {
      return null;
    }

    // Si el campo de confirmación ya tiene otros errores propios (required, etc.)
    // no pisamos esos errores, solo gestionamos el de coincidencia.
    if (confirmControl.errors && !confirmControl.errors['passwordMismatch']) {
      return null;
    }

    if (passwordControl.value !== confirmControl.value) {
      confirmControl.setErrors({ ...confirmControl.errors, passwordMismatch: true });
      return { passwordMismatch: true };
    }

    // Las contraseñas coinciden: limpiamos únicamente el error de coincidencia,
    // dejando intactos otros posibles errores del control.
    if (confirmControl.errors) {
      const { passwordMismatch, ...rest } = confirmControl.errors;
      confirmControl.setErrors(Object.keys(rest).length ? rest : null);
    }

    return null;
  };
}
