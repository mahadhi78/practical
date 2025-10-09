import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AuthServiceService } from '../../../Services/auth-service.service';
import { Router, RouterModule } from '@angular/router';
import { LoginRequest } from '../../../Interface/Request/login-request';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  loginForm: FormGroup;
  loading = false;
  errorMessage = '';

  backendErrors: { [key: string]: string } = {};

  constructor(
    private fb: FormBuilder,
    private authservice: AuthServiceService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  onSubmit() {
    if (this.loginForm.invalid) return;

    this.loading = true;

    const payload: LoginRequest = this.loginForm.value;

    this.authservice.login(payload).subscribe({
      next: (res) => {
        this.loading = false;

        if (res.isSuccess) {
          const role = res.data.user.role;
          switch (role) {
            case 'admin':
              this.router.navigate(['/admin/dashboard']);
              break;
            case 'customer':
              this.router.navigate(['/customer/dashboard']);
              break;

            case 'agent':
              this.router.navigate(['/agent/dashboard']);
              break;
            default:
              this.router.navigate(['/']);
          }
        } else {
          this.errorMessage = res.message || 'Login Failed , Please try again';
        }
      },

      error: (err) => {
        this.loading = false;

        // 1️⃣ Laravel validation errors come in err.error.errors
        if (err.status === 422 && err.error?.errors) {
          const messages = Object.values(err.error.errors).flat();
          this.errorMessage = messages.join(' | ');
          return;
        }

        // 2️⃣ Other API errors
        this.errorMessage =
          err.error?.message || `Server error (${err.status}). Try again.`;
      },
    });
  }
}
