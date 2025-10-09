import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthServiceService } from '../../../Services/auth-service.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
})
export class RegisterComponent {
  registerForm: FormGroup;
  loading = false;
  backendErrors: { [key: string]: string } = {};

  constructor(
    private fb: FormBuilder,
    private authService: AuthServiceService,
    private router: Router
  ) {
    this.registerForm = this.fb.group(
      {
        name: [
          '',
          [
            Validators.required,
            Validators.minLength(3),
            Validators.maxLength(50),
          ],
        ],
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(6)]],
        password_confirmation: ['', [Validators.required]],
      },
      {
        validators: this.passwordMatchValidator, // cross-field validator
      }
    );
  }

  passwordMatchValidator(form: AbstractControl) {
    const password = form.get('password')?.value;
    const confirm = form.get('password_confirmation')?.value;
    if (password !== confirm) {
      form.get('password_confirmation')?.setErrors({ mismatch: true });
    } else {
      form.get('password_confirmation')?.setErrors(null);
    }
    return null;
  }

  onSubmit() {
    if (this.registerForm.invalid) return;

    this.loading = true;
    this.backendErrors = {};

    this.authService.register(this.registerForm.value).subscribe({
      next: (res) => {
        this.loading = false;
        if (res.isSuccess) {
          this.router.navigate(['/login']);
        } else {
          this.backendErrors['general'] = res.message || 'Registration failed';
        }
      },
      error: (err) => {
        this.loading = false;
        if (err.status === 422 && err.error?.errors) {
          for (const key in err.error.errors) {
            this.backendErrors[key] = err.error.errors[key][0];
          }
          return;
        }
        this.backendErrors['general'] =
          err.error?.message || 'Server error, try again.';
      },
    });
  }
}
