<template>
  <div class="notification-container">
    <TransitionGroup name="notification" tag="div">
      <div
        v-for="notification in notifications"
        :key="notification.id"
        class="notification"
        :class="`notification--${notification.type}`"
        @click="removeNotification(notification.id)"
      >
        <div class="notification__icon">
          <i :class="getIconClass(notification.type)"></i>
        </div>
        <div class="notification__content">
          <h4 class="notification__title">{{ notification.title }}</h4>
          <p class="notification__message">{{ notification.message }}</p>
        </div>
        <button class="notification__close" @click.stop="removeNotification(notification.id)">
          <i class="fas fa-times"></i>
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup>
import { useNotifications } from '../composables/useNotifications'

const { notifications, removeNotification } = useNotifications()

const getIconClass = (type) => {
  const icons = {
    success: 'fas fa-check-circle',
    error: 'fas fa-exclamation-circle',
    warning: 'fas fa-exclamation-triangle',
    info: 'fas fa-info-circle'
  }
  return icons[type] || icons.info
}
</script>

<style scoped>
.notification-container {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 10000;
  display: flex;
  flex-direction: column;
  gap: var(--space-12);
  max-width: 400px;
}

.notification {
  display: flex;
  align-items: flex-start;
  gap: var(--space-12);
  padding: var(--space-16);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  cursor: pointer;
  transition: all 0.3s ease;
  background: var(--color-surface);
  border-left: 4px solid;
}

.notification:hover {
  transform: translateX(-4px);
  box-shadow: var(--shadow-xl);
}

.notification--success {
  border-left-color: var(--color-success);
}

.notification--error {
  border-left-color: var(--color-error);
}

.notification--warning {
  border-left-color: var(--color-warning);
}

.notification--info {
  border-left-color: var(--color-info);
}

.notification__icon {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-full);
}

.notification--success .notification__icon {
  color: var(--color-success);
  background: rgba(var(--color-success-rgb), 0.1);
}

.notification--error .notification__icon {
  color: var(--color-error);
  background: rgba(var(--color-error-rgb), 0.1);
}

.notification--warning .notification__icon {
  color: var(--color-warning);
  background: rgba(var(--color-warning-rgb), 0.1);
}

.notification--info .notification__icon {
  color: var(--color-info);
  background: rgba(var(--color-info-rgb), 0.1);
}

.notification__content {
  flex: 1;
}

.notification__title {
  margin: 0 0 var(--space-4) 0;
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text);
}

.notification__message {
  margin: 0;
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  line-height: 1.4;
}

.notification__close {
  flex-shrink: 0;
  background: none;
  border: none;
  color: var(--color-text-secondary);
  cursor: pointer;
  padding: var(--space-4);
  border-radius: var(--radius-sm);
  transition: all 0.2s ease;
}

.notification__close:hover {
  background: rgba(var(--color-text-rgb), 0.1);
  color: var(--color-text);
}

/* Transition animations */
.notification-enter-active,
.notification-leave-active {
  transition: all 0.3s ease;
}

.notification-enter-from {
  opacity: 0;
  transform: translateX(100%);
}

.notification-leave-to {
  opacity: 0;
  transform: translateX(100%);
}

.notification-move {
  transition: transform 0.3s ease;
}

@media (max-width: 480px) {
  .notification-container {
    left: 20px;
    right: 20px;
    max-width: none;
  }
}
</style>
