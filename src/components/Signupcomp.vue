<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import styles from "../styles/longincomp.module.scss";
import { signup } from "../utils/auth";
import Toast from "./Toast.vue";

const emit = defineEmits(['switch'])

const router = useRouter()
const formData = ref({
  email: "",
  password: "",
  confirmPassword: "",
})
const errors = ref({})
const toast = ref(null)

const validateForm = () => {
  const newErrors = {}
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!formData.value.email) newErrors.email = "Email is required"
  else if (!emailRegex.test(formData.value.email)) newErrors.email = "Invalid email format"
  if (!formData.value.password) newErrors.password = "Password is required"
  else if (formData.value.password.length < 6) newErrors.password = "Password must be at least 6 characters"
  if (!formData.value.confirmPassword) newErrors.confirmPassword = "Confirm password is required"
  else if (formData.value.password !== formData.value.confirmPassword) newErrors.confirmPassword = "Passwords do not match"
  errors.value = newErrors
  return Object.keys(newErrors).length === 0
}

const handleChange = (e) => {
  formData.value[e.target.name] = e.target.value
  if (errors.value[e.target.name]) {
    errors.value[e.target.name] = ""
  }
}

const handleSubmit = async (e) => {
  e.preventDefault()
  if (!validateForm()) return
  try {
    await signup(formData.value.email, formData.value.password)
    toast.value = { message: "Signup successful!", type: "success" }
    setTimeout(() => router.push("/dashboard"), 1000)
  } catch (error) {
    toast.value = { message: error.message, type: "error" }
  }
}

const handleSwitch = () => {
  emit('switch')
}
</script>

<template>
  <form @submit="handleSubmit" :class="styles.form">
    <h1 :class="styles.form__title">create an account</h1>
    <div :class="styles.form__container">
      <input
        type="email"
        name="email"
        placeholder="Email"
        :class="styles.input"
        v-model="formData.email"
        @input="handleChange"
      />
      <span v-if="errors.email" :class="styles.error">{{ errors.email }}</span>
      <input
        type="password"
        name="password"
        placeholder="Password"
        :class="styles.input"
        v-model="formData.password"
        @input="handleChange"
      />
      <span v-if="errors.password" :class="styles.error">{{ errors.password }}</span>
      <input
        type="password"
        name="confirmPassword"
        placeholder="Confirm-Password"
        :class="styles.input"
        v-model="formData.confirmPassword"
        @input="handleChange"
      />
      <span v-if="errors.confirmPassword" :class="styles.error">{{ errors.confirmPassword }}</span>
      <button type="submit" :class="styles.button">
        signup
      </button>
    </div>
    <div :class="styles.switch_con">
      <p>or</p> <p :class="styles.switch" @click="handleSwitch">login</p>
    </div>
  </form>
  <Toast
    v-if="toast"
    :message="toast.message"
    :type="toast.type"
    @close="toast = null"
  />
</template>

<style scoped>
</style>
