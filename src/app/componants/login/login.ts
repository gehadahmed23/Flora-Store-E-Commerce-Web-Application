import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth-service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.css', '../../../../public/css/shared-styles.css']
})
export class Login {

  loginForm: FormGroup;
  constructor(private router: Router, private http: HttpClient,
    private fb: FormBuilder, private authService: AuthService
    , private toastr: ToastrService) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(3)]]
    });
  }

  get email() { return this.loginForm.get('email'); }
  get password() { return this.loginForm.get('password'); }

  onLogin() {
    if (this.loginForm.valid) {
      this.authService.login(this.email?.value, this.password?.value).subscribe({
        next: (isSuccess) => {
          console.log('Login successful:', isSuccess, ' Email:', this.email?.value, ' Password:', this.password?.value);
          if (isSuccess) {
            this.toastr.success('Welcome back! You have logged in successfully.', 'Success');
            this.router.navigateByUrl('/product');
          } else {
            this.toastr.error('Invalid email or password. Please try again.', 'Login Failed');
            alert('Invalid email or password!');
          }

        },
        error: (err) => {
          console.error('Error:', err);
        }
      });
    }
  }

}
