<template>
  <div class="search-modal">
    <input type="text" v-model="searchQuery" placeholder="Tìm kiếm..." class="search-input" />
  </div>
</template>

<script setup lang="ts">
import { ref, watch, defineEmits } from 'vue'

const emit = defineEmits<{
  (e: 'update:searchQuery', value: string): void
}>()

const searchQuery = ref<string>('')

watch(searchQuery, (newValue: string) => {
  emit('update:searchQuery', newValue)
})
</script>

<style scoped lang="scss">
.search-modal {
  position: relative;
  width: 100%;
  max-width: 500px;
  margin: 0 auto;

  .search-input {
    width: 100%;
    padding: 12px 16px;
    font-size: 16px;
    border: 1px solid #e0e0e0;
    border-radius: 8px;
    outline: none;
    transition: border-color 0.3s ease;

    &:focus {
      border-color: #007bff;
    }
  }
}
</style>
