import apiClient from './axios';

export interface UserData {
  id: string;
  steamId: string;
  role: string;
}

export const getCurrentUser = async (): Promise<UserData | null> => {
  try {
    const response = await apiClient.get<UserData>('/auth/me');
    return response.data;
  } catch {
    return null;
  }
};

export const logout = async (): Promise<void> => {
  try {
    await apiClient.post('/auth/logout');
  } catch {
  }
};
