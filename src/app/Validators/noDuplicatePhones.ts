import { AbstractControl, FormArray, ValidationErrors } from "@angular/forms";

export function noDuplicatePhones(control: AbstractControl): ValidationErrors | null {
  const formArray = control as FormArray;

  const data = (formArray.value || []) as string[];

  const hasDuplicate = data.some((p, index) => {
    return p !== '' && data.indexOf(p) !== index;
  });

  return hasDuplicate ? { duplicatePhone: true } : null;
}
