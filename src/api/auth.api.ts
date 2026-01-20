import axios from './axios'

export interface LoginPayload {
  email: string
  password: string
}

export const authApi = {
  login(data: LoginPayload) {
    return axios.post('/auth/login', data)
  },

  profile() {
    return axios.get('/auth/me')
  },
}
