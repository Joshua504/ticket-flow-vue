<script setup>
import { ref } from 'vue'
import styles from "../styles/login.module.scss"
import Logincomp from "../components/Logincomp.vue"
import Signupcomp from "../components/Signupcomp.vue";
import av_3 from "../assets/img/Blue Background.gif";

const isLogin = ref(true);
</script>

<template>
  <section :class="styles.login">
    <div :class="styles.login__logo">
      <img :src="av_3" alt="">
      <h1>ZenDesk</h1>
    </div>
    <div :class="styles.login__forms">
      <Logincomp v-if="isLogin" @switch="isLogin = false" />
      <Signupcomp v-else @switch="isLogin = true" />
    </div>
  </section>
</template>

<style scoped>
</style>
