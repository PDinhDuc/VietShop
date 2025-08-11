<template>
  <div class="layout-default">
    <Header @cart-click="navigateToCart" />

    <main>
      <router-view />
    </main>

    <Footer />
  </div>
</template>

<script setup>
import Header from '../components/layout/Header.vue'
import Footer from '../components/layout/Footer.vue'
import { useRouter } from 'vue-router'
const router = useRouter()

const navigateToCart = () => {
  router.push('/order')
}
</script>

<style scoped>
.layout-default {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
main {
  flex: 1;
}
</style>
