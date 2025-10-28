<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import styles from '../styles/nav.module.scss'

const isOpen = ref(false)
</script>

<template>
  <nav :class="styles.nav">
    <ul :class="[styles.navList, { [styles.active]: isOpen }]">
      <RouterLink :class="styles.navLink" to="/" @click="isOpen = false">
        home
      </RouterLink>
      <RouterLink :class="styles.navLink" to="/dashboard" @click="isOpen = false">
        Dashboard
      </RouterLink>
      <RouterLink :class="styles.navLink" to="/tickets" @click="isOpen = false">
        Tickets
      </RouterLink>
    </ul>
    <div :class="styles.logo">zenDesk</div>
    <div :class="styles.links">
      <div
        :class="[styles.hamburger, { [styles.active]: isOpen }]"
        @click="isOpen = !isOpen"
      >
        <span :class="styles.bars"></span>
        <span :class="styles.bars"></span>
      </div>
      <RouterLink :class="styles.login" to="/auth/login" @click="isOpen = false">
        Login
      </RouterLink>
    </div>
  </nav>
</template>

<style scoped>
</style>
