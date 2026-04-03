import { AbstractControl, ValidationErrors } from "@angular/forms";

export function NationalIdValidator(Control: AbstractControl): ValidationErrors | null {

  const regex = /^[0-9]{14}$/
  const isValid: boolean = regex.test(Control.value);

  return isValid ? null : { invalidNationalId: true };
}
