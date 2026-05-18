import api from '../lib/axios';

export interface SendOtpData {
  fullName: string;
  email: string;
  mobile: string;
  standard: string;
  board: string;
}

export interface VerifyOtpData {
  email: string;
  otp: string;
}

export interface SignupData extends SendOtpData {
  username: string;
  password?: string;
}

export interface ForgotPasswordData {
  email: string;
}

export interface VerifyForgotPasswordData {
  email: string;
  otp: string;
}

export interface ResetPasswordData {
  token: string;
  password?: string;
}

export const authService = {
  async sendOtp(data: SendOtpData) {
    const response = await api.post('/auth/send-otp', data);
    return response.data;
  },

  async verifyOtp(data: VerifyOtpData) {
    const response = await api.post('/auth/verify-otp', data);
    return response.data;
  },

  async signup(data: SignupData) {
    const response = await api.post('/auth/signup', data);
    return response.data;
  },

  async login(data: any) {
    const response = await api.post('/auth/login', data);
    return response.data;
  },

  async forgotPasswordSendOtp(data: ForgotPasswordData) {
    const response = await api.post('/auth/forgot-password/send-otp', data);
    return response.data;
  },

  async forgotPasswordVerifyOtp(data: VerifyForgotPasswordData) {
    const response = await api.post('/auth/forgot-password/verify-otp', data);
    return response.data;
  },

  async resetPassword(data: ResetPasswordData) {
    const response = await api.post('/auth/reset-password', data);
    return response.data;
  },

  async logout() {
    const response = await api.post('/auth/logout');
    return response.data;
  },

  async getMe() {
    const response = await api.get('/auth/me');
    return response.data;
  }
};
