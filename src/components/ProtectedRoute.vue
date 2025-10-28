<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { isAuthenticated } from '../utils/auth'

const router = useRouter()

onMounted(() => {
  if (!isAuthenticated()) {
    router.replace('/auth/login')
  }
})
</script>

<template>
  <slot />
</template>

<style scoped>
</style>
