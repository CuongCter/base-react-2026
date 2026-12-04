import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'

import { authApi } from '../api/auth-api'
import { useAuthStore } from '../store'

export function useLogout() {
  const queryClient = useQueryClient()
  const router = useRouter()
  const { t } = useTranslation('auth')

  return useMutation({
    mutationFn: authApi.logout,
    meta: { skipErrorToast: true },
    // Log out locally even if the server call fails
    onSettled: async () => {
      useAuthStore.getState().clearSession('logout')
      // Re-run route guards: the protected layout redirects to /login
      await router.invalidate()
      // Drop cached data only once protected pages are unmounted (avoids refetches)
      queryClient.clear()
      toast.success(t('logout.success'))
    },
  })
}
