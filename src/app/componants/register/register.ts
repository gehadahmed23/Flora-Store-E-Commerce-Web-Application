import { JsonPipe, CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { noDuplicatePhones } from '../../Validators/noDuplicatePhones';
import { NationalIdValidator } from '../../Validators/national-id-validator';
import { PhoneValidator } from '../../Validators/phone-validator';
import { PasswordMatchValidator } from '../../Validators/password-match-validator';
import { Router, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { IUser } from '../../Models/iuser';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe, CommonModule, FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  registerForm: FormGroup;

  constructor(private fb: FormBuilder, private router: Router, private http: HttpClient, private authService: AuthService) {
    this.registerForm = this.fb.group({
      userName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
      nationalId: ['', [Validators.required, NationalIdValidator]],
      role: ['user']
    }, {
      validators: [PasswordMatchValidator]
    });
  }

  get username() { return this.registerForm.get('username'); }
  get email() { return this.registerForm.get('email'); }
  get password() { return this.registerForm.get('password'); }
  get confirmPassword() { return this.registerForm.get('confirmPassword'); }
  get nationalId() { return this.registerForm.get('nationalId'); }
  get role() { return this.registerForm.get('role'); }

  onRegister() {
    if (this.registerForm.valid) {
      this.http.post('http://localhost:3000/users', this.registerForm.value).subscribe({
        next: () => {
          console.log('Registration successful', this.registerForm.value);
          alert('Registration successful! Please login.');
          this.router.navigate(['/login']);
        },
        error: () => alert('Error saving user!')
      });
    }
  }
}
