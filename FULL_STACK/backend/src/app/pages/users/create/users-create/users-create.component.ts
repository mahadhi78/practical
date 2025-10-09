import { Component } from '@angular/core';
import { UserServiceService } from '../../user-service.service';
import { Router } from '@angular/router';
import { UsersFormComponent } from '../../form/users-form/users-form.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-users-create',
  imports: [UsersFormComponent, CommonModule],
  templateUrl: './users-create.component.html',
  styleUrl: './users-create.component.css',
})
export class UsersCreateComponent {
  loading = false;
  backendErrors: Record<string, string> = {};

  constructor(private userService: UserServiceService, private router: Router) {}

  onSubmit(formValue: any) {
    this.loading = true;
    this.backendErrors = {};

    this.userService.create(formValue).subscribe({
      next: () => this.router.navigate(['/users']),
      error: (err) => {
        this.loading = false;
        if (err.status === 422 && err.error?.errors) {
          Object.keys(err.error.errors).forEach((key) => {
            this.backendErrors[key] = err.error.errors[key][0];
          });
          return;
        }
        this.backendErrors['general'] = err.error?.message || `Server error (${err.status})`;
      },
    });
  }
}
