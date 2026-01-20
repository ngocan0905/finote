import { authApi, type LoginPayload } from '../../../api/auth.api'

export const authService = {
  async login(payload: LoginPayload) {
    const res = await authApi.login(payload)
    localStorage.setItem('access_token', res.data.access_token)
    return res
  },
}
