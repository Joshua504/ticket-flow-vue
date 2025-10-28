<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { getCurrentUser, logout } from '../utils/auth'
import styles from '../styles/dashboard.module.scss'

const router = useRouter()
const user = ref(null)
const stats = ref({
  total: 0,
  open: 0,
  resolved: 0,
})

onMounted(() => {
  const currentUser = getCurrentUser()
  user.value = currentUser

  // Calculate stats from localStorage
  const tickets = JSON.parse(localStorage.getItem('tickets') || '[]')
  const total = tickets.length
  const open = tickets.filter((ticket) => ticket.status === 'open').length
  const resolved = tickets.filter((ticket) => ticket.status === 'resolved').length

  stats.value = { total, open, resolved }
})

const handleLogout = () => {
  logout()
  router.push('/auth/login')
}
</script>

<template>
  <div :class="styles.container">
    <header :class="styles.header">
      <h1>Dashboard</h1>
      <button @click="handleLogout" :class="styles.logoutBtn">
        Logout
      </button>
    </header>

    <div :class="styles.stats">
      <div :class="styles.statCard">
        <h3>Total Tickets</h3>
        <p :class="styles.statNumber">{{ stats.total }}</p>
      </div>
      <div :class="styles.statCard">
        <h3>Open Tickets</h3>
        <p :class="styles.statNumber">{{ stats.open }}</p>
      </div>
      <div :class="styles.statCard">
        <h3>Resolved Tickets</h3>
        <p :class="styles.statNumber">{{ stats.resolved }}</p>
      </div>
    </div>

    <div :class="styles.actions">
      <RouterLink to="/tickets" :class="styles.ticketLink">
        Go to Ticket Management
      </RouterLink>
    </div>
  </div>
</template>

<style scoped>
</style>
