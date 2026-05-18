import api from '../lib/axios';

export interface UpdateProfileData {
  fullName?: string;
  mobile?: string;
  standard?: string;
}

export interface UpdatePasswordData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export const userService = {
  async getProfile() {
    const response = await api.get('/users/profile');
    return response.data;
  },

  async updateProfile(data: UpdateProfileData) {
    const response = await api.patch('/users/profile', data);
    return response.data;
  },

  async updatePassword(data: UpdatePasswordData) {
    const response = await api.patch('/users/update-password', data);
    return response.data;
  }
};
