<template>
  <div class="product-card" @click="$emit('click', product.id)">
    <h2 class="product-name">{{ product.name }}</h2>
    <p class="product-price">{{ formatPrice(product.price) }}</p>
  </div>
</template>

<script lang="ts" setup>
import { defineProps, defineEmits } from 'vue'
import type { Product } from '@/config.interface'

const props = defineProps<{ product: Product }>()

const emit = defineEmits<{
  (e: 'click', id: number): void
}>()

function formatPrice(price: number): string {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(price)
}
</script>

<style lang="scss" scoped>
.product-card {
  width: 200px;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 12px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
  transition: box-shadow 0.2s ease;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;

  &:hover {
    box-shadow: 0 6px 14px rgba(0, 0, 0, 0.1);
  }

  .product-image {
    width: 100%;
    height: 200px;
    object-fit: cover;
    border-radius: 6px;
    margin-bottom: 12px;
  }

  .product-name {
    font-weight: 600;
    font-size: 1.1rem;
    margin-bottom: 8px;
    text-align: center;
  }

  .product-price {
    font-weight: 700;
    color: #e63946;
    font-size: 1rem;
  }
}
</style>
