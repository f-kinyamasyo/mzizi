export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  expires_in: string;
  user_type: string;
  organization_name: string;
  staff_name: string;
  profile_pic_url: string;
  staff_number: string;
  staff_gender: string;
}

export interface SendOtpRequest {
  recipient: string;
}

export interface VerifyOtpRequest {
  token: number;
  recipient: string;
}
