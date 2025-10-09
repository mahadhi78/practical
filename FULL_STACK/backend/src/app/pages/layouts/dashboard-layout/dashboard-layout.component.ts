import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { AuthServiceService } from '../../../Services/auth-service.service';
import { CommonModule } from '@angular/common';
import { environment } from '../../../../environments/environment.development';

@Component({
  selector: 'app-dashboard-layout',
  imports: [RouterOutlet,CommonModule],
  templateUrl: './dashboard-layout.component.html',
  styleUrl: './dashboard-layout.component.css',
})
export class DashboardLayoutComponent implements OnInit {
  userRole: string | null = '';
  currentTime: string = '';
  title:string = environment.SystemName

  constructor(
    private authservice: AuthServiceService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.userRole = this.authservice.getUserRole();
    this.updateTime();
    setInterval(() => {
      this.updateTime();
    }, 1000);
  }

  logout() {
    this.authservice.logout();
    this.router.navigate(['/login']);
  }

  private updateTime() {
    const now = new Date();
    this.currentTime = now.toLocaleTimeString();
  }
}
