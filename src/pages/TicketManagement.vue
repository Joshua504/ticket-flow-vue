<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { getCurrentUser, logout } from '../utils/auth'
import Toast from '../components/Toast.vue'
import styles from '../styles/ticketManagement.module.scss'

const router = useRouter()

const tickets = ref([])
const loading = ref(true)
const error = ref(null)
const isCreateFormOpen = ref(false)
const editingTicket = ref(null)
const formData = ref({
  title: '',
  description: '',
  priority: 'medium',
  status: ''
})
const errors = ref({})
const toast = ref(null)

onMounted(async () => {
  const user = getCurrentUser()
  if (!user) {
    router.push('/auth/login')
    return
  }
  await loadTickets()
})

const loadTickets = async () => {
  loading.value = true
  error.value = null
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500))
    const storedTickets = JSON.parse(localStorage.getItem('tickets') || '[]')
    tickets.value = storedTickets
  } catch (err) {
    error.value = 'Failed to load tickets. Please try again.'
  } finally {
    loading.value = false
  }
}

const saveTickets = (newTickets) => {
  localStorage.setItem('tickets', JSON.stringify(newTickets))
}

const handleLogout = () => {
  logout()
  router.push('/auth/login')
}

const openCreateForm = () => {
  isCreateFormOpen.value = true
}

const resetForm = () => {
  formData.value = {
    title: '',
    description: '',
    priority: 'medium',
    status: ''
  }
  errors.value = {}
  isCreateFormOpen.value = false
  editingTicket.value = null
}

const validateField = (field, value) => {
  const validationRules = {
    title: (val) => val.trim().length < 3 ? 'Title must be at least 3 characters.' : '',
    description: (val) => val.length > 500 ? 'Description must be less than 500 characters.' : '',
    status: (val) => !['open', 'in_progress', 'closed'].includes(val) ? 'Please select a valid status.' : ''
  }
  return validationRules[field] ? validationRules[field](value) : ''
}

const handleInputValidation = (field) => {
  const value = formData.value[field]
  errors.value[field] = validateField(field, value)
}

const isFormValid = () => {
  const requiredFields = ['title', 'status']
  for (const field of requiredFields) {
    handleInputValidation(field)
    if (errors.value[field]) return false
  }
  return true
}

const showToast = (message, type = 'success') => {
  toast.value = { message, type }
}

const handleCreateTicket = async () => {
  if (!isFormValid()) return

  try {
    const newTicket = {
      id: Date.now().toString(),
      ...formData.value,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    tickets.value.push(newTicket)
    saveTickets(tickets.value)
    resetForm()
    showToast('Ticket created successfully!')
  } catch (err) {
    showToast('Failed to create ticket.', 'error')
  }
}

const handleEditTicket = (ticket) => {
  editingTicket.value = ticket
  formData.value = { ...ticket }
  errors.value = {}
}

const handleUpdateTicket = async () => {
  if (!isFormValid()) return

  try {
    const index = tickets.value.findIndex(t => t.id === editingTicket.value.id)
    if (index !== -1) {
      tickets.value[index] = {
        ...tickets.value[index],
        ...formData.value,
        updatedAt: new Date().toISOString()
      }
      saveTickets(tickets.value)
      resetForm()
      showToast('Ticket updated successfully!')
    }
  } catch (err) {
    showToast('Failed to update ticket.', 'error')
  }
}

const handleDeleteTicket = async (id) => {
  if (!confirm('Are you sure you want to delete this ticket?')) return

  try {
    tickets.value = tickets.value.filter(t => t.id !== id)
    saveTickets(tickets.value)
    showToast('Ticket deleted successfully!')
  } catch (err) {
    showToast('Failed to delete ticket.', 'error')
  }
}

const getStatusColor = (status) => {
  const colors = {
    open: '#4caf50',
    in_progress: '#ff9800',
    closed: '#f44336'
  }
  return colors[status] || '#9e9e9e'
}

const getPriorityColor = (priority) => {
  const colors = {
    low: '#2196f3',
    medium: '#ff9800',
    high: '#f44336'
  }
  return colors[priority] || '#9e9e9e'
}

</script>

<template>
  <div :class="styles.container">
    <header :class="styles.header">
      <h1>Ticket Management</h1>
      <button @click="handleLogout" :class="styles.logoutBtn">
        Logout
      </button>
    </header>

    <div :class="styles.content">
      <div :class="styles.actions">
        <button
          @click="openCreateForm"
          :class="styles.createBtn"
        >
          Create New Ticket
        </button>
      </div>

      <div
        v-if="isCreateFormOpen || editingTicket"
        :class="styles.form"
      >
        <h2>{{ editingTicket ? 'Edit Ticket' : 'Create New Ticket' }}</h2>

        <div :class="styles.formGroup">
          <label for="title">Title *</label>
          <input
          id="title"
          type="text"
          v-model="formData.title"
          :class="errors.title ? styles.error : ''"
            @input="handleInputValidation('title')"
          />
          <span v-if="errors.title" :class="styles.errorText">{{ errors.title }}</span>
        </div>

        <div :class="styles.formGroup">
          <label for="description">Description</label>
          <textarea
          id="description"
          v-model="formData.description"
          rows="4"
          :class="errors.description ? styles.error : ''"
            @input="handleInputValidation('description')"
          />
          <span v-if="errors.description" :class="styles.errorText">{{ errors.description }}</span>
        </div>

        <div :class="styles.formRow">
          <div :class="styles.formGroup">
            <label for="priority">Priority</label>
            <select
              id="priority"
              v-model="formData.priority"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div :class="styles.formGroup">
            <label for="status">Status</label>
            <select
            id="status"
            v-model="formData.status"
            :class="errors.status ? styles.error : ''"
              @change="handleInputValidation('status')"
            >
            <option value="" disabled>Select Status</option>
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
              <option value="closed">Closed</option>
            </select>
            <span v-if="errors.status" :class="styles.errorText">{{ errors.status }}</span>
          </div>
        </div>

        <div :class="styles.formActions">
          <button @click="editingTicket ? handleUpdateTicket() : handleCreateTicket()" :class="styles.submitBtn">
            {{ editingTicket ? 'Update Ticket' : 'Create Ticket' }}
          </button>
          <button type="button" @click="resetForm" :class="styles.cancelBtn">
            Cancel
          </button>
        </div>
      </div>

      <div v-if="loading" :class="styles.loadingState">
        <p>Loading tickets...</p>
      </div>
      <div v-else-if="error" :class="styles.errorState">
        <p>{{ error }}</p>
        <button @click="() => { error = null; onMounted() }" :class="styles.retryBtn">Retry</button>
      </div>
      <div v-else :class="styles.ticketsGrid">
        <div v-if="tickets.length === 0" :class="styles.emptyState">
          <p>No tickets found. Create your first ticket!</p>
        </div>
        <div
          v-else
          v-for="ticket in tickets"
          :key="ticket.id"
          :class="styles.ticketCard"
        >
          <div :class="styles.ticketHeader">
            <h3 :class="styles.ticketTitle">{{ ticket.title }}</h3>
            <div :class="styles.ticketTags">
              <span
                :class="styles.statusTag"
                :style="{ backgroundColor: getStatusColor(ticket.status) }"
              >
                {{ ticket.status }}
              </span>
              <span
                :class="styles.priorityTag"
                :style="{ backgroundColor: getPriorityColor(ticket.priority) }"
              >
                {{ ticket.priority }}
              </span>
            </div>
          </div>

          <p :class="styles.ticketDescription">{{ ticket.description }}</p>

          <div :class="styles.ticketMeta">
            <span>Created: {{ new Date(ticket.createdAt).toLocaleDateString() }}</span>
            <span v-if="ticket.updatedAt !== ticket.createdAt">
              Updated: {{ new Date(ticket.updatedAt).toLocaleDateString() }}
            </span>
          </div>

          <div :class="styles.ticketActions">
            <button
              @click="handleEditTicket(ticket)"
              :class="styles.editBtn"
            >
              Edit
            </button>
            <button
              @click="handleDeleteTicket(ticket.id)"
              :class="styles.deleteBtn"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>

    <Toast
      v-if="toast"
      :message="toast.message"
      :type="toast.type"
      @close="toast = null"
    />
  </div>
</template>

<style scoped>
</style>
