import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: number;
    name: string;
    email: string;
    role: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/auth`;

  constructor(private httpClient: HttpClient) {}

  public async login(credentials: LoginRequest): Promise<AuthResponse> {
    return await this.httpClient.post<AuthResponse>(`${this.apiUrl}/login`, credentials)
      .toPromise()
      .then((response: AuthResponse | undefined) => {
        if (response) {
          localStorage.setItem('token', response.token);
          localStorage.setItem('user', JSON.stringify(response.user));
          return response;
        }
        throw new Error('Login failed');
      });
  }

  public async register(userData: RegisterRequest): Promise<AuthResponse> {
    return await this.httpClient.post<AuthResponse>(`${this.apiUrl}/register`, userData)
      .toPromise()
      .then((response: AuthResponse | undefined) => {
        if (response) {
          localStorage.setItem('token', response.token);
          localStorage.setItem('user', JSON.stringify(response.user));
          return response;
        }
        throw new Error('Registration failed');
      });
  }

  public async logout(): Promise<void> {
    return await this.httpClient.post(`${this.apiUrl}/logout`, {})
      .toPromise()
      .then(() => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      });
  }

  public getToken(): string | null {
    return localStorage.getItem('token');
  }

  public getUser(): any {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  public isAuthenticated(): boolean {
    return !!this.getToken();
  }
}