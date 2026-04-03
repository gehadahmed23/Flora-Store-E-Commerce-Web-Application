import { AbstractControl, FormControl, FormGroup, ValidationErrors } from "@angular/forms";

export function PasswordMatchValidator(control: AbstractControl): ValidationErrors | null {
  let formControl = control as FormGroup
  let pass = formControl.get('password')?.value;
  let confirmPass = formControl.get('confirmPassword')?.value;

  let isValid = (pass === confirmPass)
  console.log(`${confirmPass}, pass ${pass}, isValid ${isValid}`)
  return (isValid) ? null : { passwordMismatch: { message: 'Passwords do not match' } }
}
