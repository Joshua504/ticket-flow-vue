<script setup>
import { onMounted, onUnmounted } from 'vue'
import styles from '../styles/toast.module.scss';

defineProps({
  message: String,
  type: String
})

const emit = defineEmits(['close'])

let timer

onMounted(() => {
timer = setTimeout(() => {
emit('close')
}, 3000)
})

onUnmounted(() => {
  if (timer) clearTimeout(timer)
})
</script>

<template>
  <div :class="[styles.toast, styles[type]]">
    <span>{{ message }}</span>
    <button @click="emit('close')" :class="styles.closeBtn">×</button>
  </div>
</template>

<style scoped>
</style>
