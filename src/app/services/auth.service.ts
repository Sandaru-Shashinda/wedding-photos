import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../environments/environment';

const AUTH_KEY = 'samashi-admin-auth';

interface LoginPayload {
  username: string;
  password: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/auth/login`;

  readonly isLoggedIn = signal(window.localStorage.getItem(AUTH_KEY) === 'true');

  login(payload: LoginPayload) {
    return this.http.post<{ success: boolean }>(this.baseUrl, payload);
  }

  setAuthenticated(value: boolean): void {
    this.isLoggedIn.set(value);
    window.localStorage.setItem(AUTH_KEY, value ? 'true' : 'false');
  }

  logout(): void {
    this.setAuthenticated(false);
  }
}
