import api from '../services/api';

type LoginPayload = {
  email: string;
  password: string;
};

type LoginResponse = {
  token: string;
  usuario: {
    id: number;
    nome: string;
    email: string;
  };
};

export async function loginRequest(payload: LoginPayload) {
  const response = await api.post<LoginResponse>('/login', payload);
  return response.data;
}

export async function logoutRequest() {
  return api.post('/logout');
}
