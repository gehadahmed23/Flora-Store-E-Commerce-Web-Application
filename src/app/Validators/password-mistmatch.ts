import { AbstractControl, FormGroup, ValidationErrors } from "@angular/forms";

export function PasswordMatchValidtor(control: AbstractControl): ValidationErrors | null {
    let myForm = control as FormGroup

    let pass = myForm.get('password')?.value;
    let confirmPass = myForm.get('confirmPassword')?.value;
    console.log(pass === confirmPass);

    return pass === confirmPass ? null : { passwordMistmatch: true };

}
