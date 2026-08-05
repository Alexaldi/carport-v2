import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { adminApi } from '../api/adminApi.js'
import { bookingApi } from '../api/bookingApi.js'
import { queryKeys } from '../constants/queryKeys.js'

export function useCreateBooking() {
  return useMutation({ mutationFn: bookingApi.create })
}

export function useFindTracking() {
  return useMutation({ mutationFn: bookingApi.findTracking })
}

export function useTracking(token) {
  return useQuery({
    queryKey: queryKeys.tracking(token),
    queryFn: () => bookingApi.getTracking(token),
    enabled: Boolean(token),
  })
}

export function useDashboard(filters) {
  return useQuery({
    queryKey: queryKeys.dashboard(filters),
    queryFn: () => adminApi.getDashboard(filters),
  })
}

export function useAdminBooking(id) {
  return useQuery({
    queryKey: queryKeys.adminBooking(id),
    queryFn: () => adminApi.getBooking(id),
    enabled: Boolean(id),
  })
}

export function useTransitionBooking() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, action }) => adminApi.transitionBooking(id, action),
    onSuccess: () => queryClient.invalidateQueries(),
  })
}

export function useSettings() {
  return useQuery({ queryKey: queryKeys.settings, queryFn: adminApi.getSettings })
}

export function useSaveSettings() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: adminApi.saveSettings,
    onSuccess: () => queryClient.invalidateQueries(),
  })
}

export function useResetDemo() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: adminApi.resetDemo,
    onSuccess: () => queryClient.invalidateQueries(),
  })
}
