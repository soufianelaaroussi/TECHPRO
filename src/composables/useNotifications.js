import { ref, reactive } from 'vue'

const notifications = ref([])
let nextId = 1

export function useNotifications() {
  const addNotification = (notification) => {
    const id = nextId++
    const newNotification = {
      id,
      type: 'info', // success, error, warning, info
      title: '',
      message: '',
      duration: 3000,
      ...notification
    }
    
    notifications.value.push(newNotification)
    
    // Auto remove after duration
    if (newNotification.duration > 0) {
      setTimeout(() => {
        removeNotification(id)
      }, newNotification.duration)
    }
    
    return id
  }
  
  const removeNotification = (id) => {
    const index = notifications.value.findIndex(n => n.id === id)
    if (index > -1) {
      notifications.value.splice(index, 1)
    }
  }
  
  const clearAll = () => {
    notifications.value = []
  }
  
  // Convenience methods
  const success = (message, title = 'Success') => {
    return addNotification({ type: 'success', title, message })
  }
  
  const error = (message, title = 'Error') => {
    return addNotification({ type: 'error', title, message, duration: 5000 })
  }
  
  const warning = (message, title = 'Warning') => {
    return addNotification({ type: 'warning', title, message })
  }
  
  const info = (message, title = 'Info') => {
    return addNotification({ type: 'info', title, message })
  }
  
  return {
    notifications,
    addNotification,
    removeNotification,
    clearAll,
    success,
    error,
    warning,
    info
  }
}
