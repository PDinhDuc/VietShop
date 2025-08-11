<template>
  <header class="header">
    <div class="header__left" @click="navigateToHome">
      <h1 class="header__title">VietShop</h1>
    </div>
    <div class="header__right">
      <button class="icon-btn" aria-label="Giỏ hàng" @click="emitCartClick">
        <font-awesome-icon :icon="['fas', 'shopping-cart']" />
      </button>

      <button class="icon-btn" aria-label="Menu" @click="emitMenuToggle">
        <font-awesome-icon :icon="['fas', 'bars']" />
      </button>
    </div>
  </header>
</template>

<script lang="ts" setup>
import { defineEmits } from 'vue'
import { useRouter } from 'vue-router'

const emit = defineEmits(['cart-click', 'menu-toggle'])
const router = useRouter()

function emitCartClick() {
  emit('cart-click')
}

function emitMenuToggle() {
  emit('menu-toggle')
}

const navigateToHome = () => {
  router.push('/')
}
</script>

<style lang="scss" scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 20px;
  background-color: #1e88e5;
  color: white;

  &__left {
    .header__title {
      font-size: 1.8rem;
      font-weight: 700;
      user-select: none;
    }

    &:hover {
      cursor: pointer;
    }
  }

  &__right {
    display: flex;
    gap: 16px;

    .icon-btn {
      background: transparent;
      border: none;
      color: white;
      cursor: pointer;
      padding: 6px;
      border-radius: 4px;
      transition: background-color 0.2s ease;

      &:hover {
        background-color: rgba(255, 255, 255, 0.2);
      }

      svg {
        width: 24px;
        height: 24px;
      }
    }
  }
}
</style>
