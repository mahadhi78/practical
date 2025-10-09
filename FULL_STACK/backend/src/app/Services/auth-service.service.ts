import { HttpClient } from '@angular/common/http';
import { Injectable, NgZone } from '@angular/core';
import { environment } from '../../environments/environment';
import {
  LoginRequest,
  RegisterRequest,
} from '../Interface/Request/login-request';
import { map, Observable } from 'rxjs';
import { ApiResponse, AuthResponse } from '../Interface/Response/api-response';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthServiceService {
  apiBaseUrl: string = environment.apiBaseUrl;
  private tokenKey: string = environment.tokenKey;
  private roleKey: string = environment.roleKey;
  private inactivityTimeLimit = 10 * 60 * 1000;
  private inactivityTimer: any;

  constructor(
    private http: HttpClient,
    private router: Router,
    private ngZone: NgZone
  ) {
    this.initInactivityWatcher();
  }

  //LOGIN
  login(data: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiBaseUrl}/login`, data).pipe(
      map((response) => {
        if (response.isSuccess) {
          localStorage.setItem(this.tokenKey, response.data.token);
          localStorage.setItem(this.roleKey, response.data.user.role);
          this.resetInactivityTimer();
        }
        return response;
      })
    );
  }

  register(data: RegisterRequest): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.apiBaseUrl}/register`, data)
      .pipe(
        map((response) => {
          if (response.isSuccess) {
            this.router.navigate(['/login']);
          }
          return response;
        })
      );
  }

  // check if user logged in

  isLoggedIn(): boolean {
    const token = this.getToken();
    if (!token || this.isTokenExpired()) {
      this.logout();
      return false;
    }
    return true;
  }

  private isTokenExpired() {
    return false;
  }

  logout = (): void => {
    localStorage.removeItem(this.tokenKey);
    clearTimeout(this.inactivityTimer);
  };
  getToken = (): string | null => localStorage.getItem(this.tokenKey) || '';

  getUserRole = (): string | null => localStorage.getItem(this.roleKey) || '';

  // tracking login
  private initInactivityWatcher() {
    if (typeof window !== 'undefined') {
      ['mousemove', 'keydown', 'click', 'scroll'].forEach((event) => {
        window.addEventListener(event, () => this.resetInactivityTimer());
      });
    }
    this.resetInactivityTimer();
  }

  private resetInactivityTimer() {
    clearTimeout(this.inactivityTimer);
    this.ngZone.runOutsideAngular(() => {
      this.inactivityTimer = setTimeout(() => {
        this.ngZone.run(() => {
          this.logout();
          alert('you have beeen logout out due to inactivity');
        });
      }, this.inactivityTimeLimit);
    });
  }
}
