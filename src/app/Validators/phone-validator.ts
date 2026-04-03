import { AbstractControl, ValidationErrors } from "@angular/forms";

export function PhoneValidator(Control: AbstractControl): ValidationErrors | null {
  let regex = /^01[0125][0-9]{8}$/;
  let isValid: Boolean = regex.test(Control.value);

  return (isValid) ? null : { inValidPhoneNumber: true }
}
