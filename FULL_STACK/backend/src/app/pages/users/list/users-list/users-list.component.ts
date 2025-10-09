import { Component, OnInit } from '@angular/core';
import { User } from '../../user.model';
import { UserServiceService } from '../../user-service.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-users-list',
  imports: [],
  templateUrl: './users-list.component.html',
  styleUrl: './users-list.component.css',
})
export class UsersListComponent implements OnInit {
  users: User[] = [];
  constructor(
    private userservice: UserServiceService,
    private router: Router
  ) {}

  ngOnInit(): void {}

  // fetch users from services
  fetchuser() {
    this.userservice.getAll().subscribe((res) => (this.users = res));
  }

  editUser(user: User) {
    this.router.navigate(['/users/edit', user.id]);
  }

  deleteUser(id: number) {
    if (!confirm('Are you sure ? ')) return;

    this.userservice.delete(id).subscribe(() => this.fetchuser());
  }
}
