<script setup>
import Nav from './components/Nav.vue'
import Footer from './components/Footer.vue'
</script>

<template>
  <Nav />
  <router-view />
  <Footer />
</template>

<style scoped lang="scss">
@use './styles/_variables.scss' as *;

*{
  box-sizing: border-box;
  list-style: none;
  font-family: $font-1;
}
</style>
