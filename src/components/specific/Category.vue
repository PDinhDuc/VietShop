<template>
  <th>{{ props.stt }}</th>
  <th>{{ props.title }}</th>
  <th>
    <button>add</button>
    <button>edit</button>
    <button>update</button>
    <button>delete</button>
  </th>
</template>

<script lang="ts" setup>
interface Props {
  stt: number
  title: string
}

const props = defineProps<Props>()
defineEmits<{
  (e: 'click'): void
}>()
</script>

<style lang="scss" scoped>
.category {
  width: 45%;
  aspect-ratio: 1 / 1;
  background-color: #f5f5f5;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }

  &__image {
    width: 64px;
    height: 64px;
    object-fit: cover;
    border-radius: 6px;
    margin-bottom: 8px;
  }

  &__title {
    font-size: 14px;
    font-weight: 500;
    color: #333;
    text-align: center;
  }
}
</style>
