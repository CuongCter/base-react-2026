import { useMutation } from '@tanstack/react-query'

import { authApi } from '../api/auth-api'
import { useAuthStore } from '../store'

export function useLogin() {
  return useMutation({
    mutationFn: authApi.login,
    // The form shows credential errors inline
    meta: { skipErrorToast: true },
    onSuccess: ({ user, accessToken }) => {
      useAuthStore.getState().setSession({ user, accessToken })
    },
  })
}
