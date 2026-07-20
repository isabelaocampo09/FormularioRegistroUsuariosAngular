# Registro de Usuario — Angular 19 (Reactive Forms)

Formulario de registro construido con **Angular v19** y el enfoque de
**Reactive Forms** (`FormBuilder` + `FormGroup` + `FormControl`). Toda la
lógica de validación vive en la clase del componente, no en la plantilla.

## Requisitos previos

- Node.js 18.19+ o 20.9+ (recomendado por Angular 19)
- npm 9+
- Angular CLI 19 (`npm install -g @angular/cli@19`, opcional si usas `npx`)

## Instalación

```bash
npm install
```

## Ejecutar en desarrollo

```bash
npm start
# o: ng serve
```

Luego abre `http://localhost:4200` en el navegador.

## Compilar para producción

```bash
npm run build
```

Los artefactos quedan en `dist/angular-registro-reactive-forms`.

## Estructura relevante

```
src/app/
├── app.component.ts                       # Componente raíz standalone
├── user-registration/
│   ├── user-registration.component.ts     # Lógica del formulario (FormBuilder, getters, submit)
│   ├── user-registration.component.html   # Plantilla (solo lectura de estado, sin lógica)
│   └── user-registration.component.css    # Estilos
└── validators/
    ├── password-match.validator.ts        # Validador de grupo (cross-field): contraseña === confirmación
    └── no-whitespace.validator.ts         # Validador de campo: nombre de usuario sin espacios
```

## Campos y validaciones

| Campo                  | Validaciones                                                            |
|-------------------------|--------------------------------------------------------------------------|
| Nombre completo         | `required`, `minLength(3)`                                              |
| Correo electrónico      | `required`, `email`                                                     |
| Nombre de usuario       | `required`, `pattern` (letras, números y `_`), sin espacios (custom)    |
| Contraseña               | `required`, `minLength(8)`                                              |
| Confirmar contraseña    | `required` + validador de grupo `passwordMatchValidator`                |
| Edad                    | `required`, `min(15)`, `max(90)`                                        |
| Términos y condiciones  | `requiredTrue`                                                          |

El validador `passwordMatchValidator('password', 'confirmPassword')` se
aplica a nivel del `FormGroup` y marca el error `passwordMismatch` en el
control `confirmPassword` cuando los valores no coinciden.

Los mensajes de error de cada campo solo se muestran cuando el control ha
sido **tocado** (`touched`) o **modificado** (`dirty`), mediante el método
`shouldShowError(controlName)` del componente.

El botón **Registrarme** permanece deshabilitado (`[disabled]="registrationForm.invalid"`)
mientras el formulario tenga errores.

Al enviar un formulario válido se muestra un resumen con los datos
ingresados (nombre, correo, usuario y edad), **sin incluir la contraseña**.

## Funcionalidades opcionales implementadas

- **Indicador de fortaleza de contraseña** (débil / media / fuerte) según
  longitud, mayúsculas/minúsculas, números y caracteres especiales.
- **Mostrar/ocultar contraseña** con un botón interruptor, tanto en el
  campo de contraseña como en el de confirmación.
- **Segundo validador personalizado a nivel de campo**: el nombre de
  usuario no puede contener espacios (`noWhitespaceValidator`).
- **Reinicio del formulario tras un registro exitoso**: el formulario se
  limpia y deshabilita, mostrando un mensaje de confirmación con opción de
  registrar otro usuario.
- **Estilos de estado** (`is-valid` / `is-invalid`) aplicados según la
  validez de cada control.

## Notas técnicas

- El proyecto usa componentes **standalone** (por defecto en Angular 19),
  por lo que `ReactiveFormsModule` se importa directamente en el array
  `imports` de `UserRegistrationComponent`, en lugar de un `NgModule`
  tradicional.
- No se utiliza `ngModel` en ningún punto del formulario (Template-Driven
  Forms queda explícitamente descartado).
