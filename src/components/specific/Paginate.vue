<template>
  <div class="paginate">
    <button class="paginate__btn" :disabled="currentPage === 1" @click="goToPage(currentPage - 1)">
      Prev
    </button>

    <button
      v-for="page in totalPages"
      :key="page"
      @click="goToPage(page)"
      :class="{ active: page === currentPage }"
      class="paginate__btn"
    >
      {{ page }}
    </button>

    <button
      class="paginate__btn"
      :disabled="currentPage === totalPages"
      @click="goToPage(currentPage + 1)"
    >
      Next
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface Props {
  totalItem: number
  itemsPerPage: number
  currentPage: number
}

const props = withDefaults(defineProps<Props>(), {
  itemsPerPage: 5,
  currentPage: 1,
})

const emit = defineEmits<{
  (e: 'update:currentPage', currentPage: number): void
}>()

const currentPage = ref(props.currentPage)

const totalPages = computed(() => {
  return Math.ceil(props.totalItem / props.itemsPerPage)
})

const paginatedItems = computed(() => {
  const start = (currentPage.value - 1) * props.itemsPerPage
  const end = start + props.itemsPerPage
})

function goToPage(page: number) {
  if (page < 1 || page > totalPages.value) return
  currentPage.value = page
  emit('update:currentPage', page)
}
</script>

<style lang="scss" scoped>
.paginate {
  display: flex;
  gap: 6px;
  justify-content: center;
  align-items: center;
  margin-top: 16px;

  &__btn {
    background: #fff;
    border: 1px solid #ddd;
    padding: 6px 12px;
    border-radius: 6px;
    cursor: pointer;
    font-size: 14px;
    transition: all 0.2s ease;

    &:hover:not(:disabled) {
      background: #f0f0f0;
    }

    &.active {
      background: #007bff;
      color: #fff;
      border-color: #007bff;
    }

    &:disabled {
      cursor: not-allowed;
      opacity: 0.5;
    }
  }
}
</style>
