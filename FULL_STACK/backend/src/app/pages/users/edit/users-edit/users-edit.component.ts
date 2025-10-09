import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserServiceService } from '../../user-service.service';

@Component({
  selector: 'app-users-edit',
  imports: [],
  templateUrl: './users-edit.component.html',
  styleUrl: './users-edit.component.css',
})
export class UsersEditComponent implements OnInit {
  userId!: number;
  user: any = null;
  backendErrors: Record<string, string> = {};
  loading = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private userService: UserServiceService
  ) {}

  ngOnInit() {
    this.userId = Number(this.route.snapshot.paramMap.get('id'));
    this.userService.getById(this.userId).subscribe((res) => (this.user = res));
  }

  onSubmit(formValue: any) {
    this.loading = true;
    this.backendErrors = {};

    this.userService.update(this.userId, formValue).subscribe({
      next: () => this.router.navigate(['/users']),
      error: (err) => {
        this.loading = false;
        if (err.status === 422 && err.error?.errors) {
          Object.keys(err.error.errors).forEach((key) => {
            this.backendErrors[key] = err.error.errors[key][0];
          });
          return;
        }
        this.backendErrors['general'] =
          err.error?.message || `Server error (${err.status})`;
      },
    });
  }
}
