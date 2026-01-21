import { Injectable } from '@angular/core';
import { BaseApiService } from '../base-api.service';
import {
  LoginRequest,
  LoginResponse,
  SendOtpRequest,
  VerifyOtpRequest
} from './auth.models';

@Injectable({ providedIn: 'root' })
export class AuthService extends BaseApiService {

  sendOtp(payload: SendOtpRequest) {
    return this.post<void>('/api/teacher/send-otp', payload);
  }

  verifyOtp(payload: VerifyOtpRequest) {
    return this.post<void>('/api/teacher/token-verification', payload);
  }

  login(payload: LoginRequest) {
    return this.post<LoginResponse>('/api/teacher/login', payload);
  }

  refreshToken(userName: string) {
    return this.post<{ access_token: string }>('/api/teacher/refresh-token', {
      userName
    });
  }

  changePassword(payload: {
    oldPassword: string;
    password: string;
    confirmPassword: string;
  }) {
    return this.post('/api/teacher/change-password', payload);
  }
}
