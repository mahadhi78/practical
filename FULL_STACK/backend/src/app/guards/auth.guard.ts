import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthServiceService } from '../Services/auth-service.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthServiceService);
  const router = inject(Router);

  // 1️⃣ Check if user is logged in
  if (!authService.isLoggedIn()) {
    router.navigate(['/login']);
    return false;
  }

  // 2️⃣ Check if route has role restriction
  const expectedRoles = route.data?.['roles'] as string[] | undefined;
  const userRole = authService.getUserRole();

  if (expectedRoles && userRole && !expectedRoles.includes(userRole)) {
    // User is logged in but role is not authorized
    redirectToDashboard(userRole, router);
    return false;
  }

  return true;
};

// Helper function to redirect user to their own dashboard
function redirectToDashboard(role: string, router: Router) {
  switch (role) {
    case 'admin':
      router.navigate(['/admin/dashboard']);
      break;
    case 'staff':
      router.navigate(['/staff/dashboard']);
      break;
    case 'agent':
      router.navigate(['/agent/dashboard']);
      break;
    default:
      router.navigate(['/login']);
  }
}
