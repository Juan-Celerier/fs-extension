import { create } from 'zustand'

let timeoutId = null

const useNotificationStore = create(set => ({
  message: null,
  type: 'success',
  actions: {
    showNotification: (message, type = 'success') => {
      if (timeoutId) clearTimeout(timeoutId)
      set({ message, type })
      timeoutId = setTimeout(() => {
        set({ message: null })
      }, 5000)
    }
  }
}))

export const useNotificationMessage = () => useNotificationStore(state => state.message)
export const useNotificationType = () => useNotificationStore(state => state.type)
export const useNotificationActions = () => useNotificationStore(state => state.actions)