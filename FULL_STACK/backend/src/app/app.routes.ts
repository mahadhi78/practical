import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './pages/layouts/auth-layout/auth-layout.component';
import { LoginComponent } from './pages/auth/login/login.component';
import { RegisterComponent } from './pages/auth/register/register.component';
import { DashboardLayoutComponent } from './pages/layouts/dashboard-layout/dashboard-layout.component';
import { SettingListComponent } from './pages/settings/setting-list/setting-list.component';
import { UsersListComponent } from './pages/users/list/users-list/users-list.component';
import { authGuard } from './guards/auth.guard';
import { AdminDashboardComponent } from './pages/dashboard/admin-dashboard/admin-dashboard.component';

export const routes: Routes = [
  {
    path: '',
    component: AuthLayoutComponent,
    children: [
      { path: 'login', component: LoginComponent },
      { path: 'register', component: RegisterComponent },
      { path: '', redirectTo: 'login', pathMatch: 'full' },
    ],
  },

  {
    path: '',
    component: DashboardLayoutComponent,
    children: [
      {
        path: 'admin',
        canActivate: [authGuard],
        data: { roles: ['admin'] },
        children: [
          { path: 'dashboard', component: AdminDashboardComponent },
          { path: 'users', component: UsersListComponent },
          { path: 'settings', component: SettingListComponent },
        ],
      },
      { path: '', redirectTo: 'login', pathMatch: 'full' },
    ],
  },
];
