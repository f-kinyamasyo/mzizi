import { Injectable, signal, PLATFORM_ID, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { Observable, tap } from 'rxjs';

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  user_name: string;
  staff_id: number;
  access_token: string;
  expires_in: string;
  user_type: string;
  organization_name: string;
  staff_name: string;
  profile_pic_url: string;
  staff_number: string;
  staff_gender: string;
}

export interface AuthData {
  user_name: string;
  staff_id: number;
  access_token: string;
  expires_in: string;
  user_type: string;
  organization_name: string;
  staff_name: string;
  profile_pic_url: string;
  staff_number: string;
  staff_gender: string;
  timestamp?: number;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'https://mobile-api-v3-sandbox.mzizi.co.ke/api/teacher/login';
  private bearerToken = 'vQV0uTMfuGRJF-SKbPB0zFS2_errL9fSmGXdCbD5tb9hHLt0kjIpULwcoUdcks148kkLdz2Z3jQ3Qk8_50f083AR0BEhvi5cw3DryVlhi8OrnCoW_wLVdJnx88_WZiIoZyHuWXjcVINhyISzBJfrfTyou0GgM3eIqpXUhCd61D3zRbPFKZl8Hgm0RHZu_aOuhe68WOg9_N9jv19pgXlvAVVIpqo9wQleLmPQGictgTgTD1vPhrUKIzMuTg2Orlx5L0xXuVE9QsjV5ZMNjFgYG_KzqDSpM-ZtENxTnBj7ucoeampJKaRWjlni_4D7G6e5G0TgY6yLmdU7jG9IvXEFAfHcOHw8lShx7fnEolPGOK_9XupD-zhRmZSVYJnMhbM1Xa3TgucUG3AIxEQ3C9u1WX6ughK1CCdQjfMrKWymO3rkRQjOGqFmfuQ2E61K1_D1KEQxfxCCA9r3hFrS8zwOWAiVwZFduWXlhN5p4MBKT45_MSUYkwIPdMjW2RCT7krG';
  private storageKey = 'mzizi_auth_data';
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);

  // Signals for auth state
  authData = signal<AuthData | null>(null);
  isAuthenticated = signal(false);

  constructor(private http: HttpClient) {
    this.loadAuthDataOnInit();
  }

  private loadAuthDataOnInit(): void {
    const data = this.loadAuthDataFromStorage();
    if (data) {
      this.authData.set(data);
      this.isAuthenticated.set(true);
    }
  }

  login(credentials: LoginRequest): Observable<LoginResponse> {
    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.bearerToken}`
    };

    return this.http.post<LoginResponse>(this.apiUrl, credentials, { headers }).pipe(
      tap((response) => {
        this.setAuthData(response);
      })
    );
  }

  setAuthData(data: LoginResponse): void {
    const authData: AuthData = {
      ...data,
      timestamp: Date.now()
    };
    this.authData.set(authData);
    this.isAuthenticated.set(true);
    this.saveAuthDataToStorage(authData);
  }

  getAuthData(): AuthData | null {
    return this.authData();
  }

  getAccessToken(): string | null {
    const data = this.authData();
    return data ? data.access_token : null;
  }

  getUserName(): string | null {
    const data = this.authData();
    return data ? data.user_name : null;
  }

  getStaffName(): string | null {
    const data = this.authData();
    return data ? data.staff_name : null;
  }

  logout(): void {
    this.authData.set(null);
    this.isAuthenticated.set(false);
    if (this.isBrowser) {
      localStorage.removeItem(this.storageKey);
    }
  }

  private saveAuthDataToStorage(data: AuthData): void {
    if (!this.isBrowser) return;
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(data));
    } catch (error) {
      console.error('Failed to save auth data to localStorage:', error);
    }
  }

  private loadAuthDataFromStorage(): AuthData | null {
    if (!this.isBrowser) return null;
    try {
      const data = localStorage.getItem(this.storageKey);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Failed to load auth data from localStorage:', error);
      return null;
    }
  }
}
