<template>
  <div class="category-form">
    <h2>{{ isEdit ? 'Edit Category' : 'Add Category' }}</h2>
    <form @submit.prevent="onSubmit">
      <div class="form-group">
        <label for="title">Category Title</label>
        <input id="title" type="text" v-model="form.title" required />
      </div>

      <div class="form-group">
        <label for="description">Description</label>
        <textarea id="description" v-model="form.description" rows="3"></textarea>
      </div>

      <div class="btn-group">
        <button type="submit">{{ isEdit ? 'Save Changes' : 'Add Category' }}</button>
        <button type="button" @click="$emit('cancel')">Cancel</button>
      </div>
    </form>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch, computed, defineProps, defineEmits } from 'vue'
import type { CategoryForm } from '@/types/category'

const props = defineProps<{
  category?: CategoryForm | null
}>()

const emit = defineEmits<{
  (e: 'save', category: CategoryForm): void
  (e: 'cancel'): void
}>()

const defaultForm: CategoryForm = {
  id: '',
  title: '',
  description: '',
  createdAt: Date.now(),
  updatedAt: Date.now(),
}

const form = ref<CategoryForm>({ ...defaultForm })

const isEdit = computed(() => !!props.category)

watch(
  () => props.category,
  (newVal) => {
    if (newVal) {
      form.value = { ...newVal }
    } else {
      form.value = { ...defaultForm }
    }
  },
  { immediate: true },
)

function onSubmit() {
  if (!form.value.title.trim()) {
    alert('Please fill in required fields.')
    return
  }

  if (!isEdit.value) {
    form.value.id = 'cat_' + Date.now()
    form.value.createdAt = Date.now()
  }
  form.value.updatedAt = Date.now()

  emit('save', { ...form.value })
}
</script>

<style lang="scss" scoped>
.category-form {
  max-width: 450px;
  padding: 20px;
  background-color: #fafafa;
  border-radius: 8px;

  h2 {
    margin-bottom: 16px;
    font-weight: 600;
    text-align: center;
  }

  .form-group {
    margin-bottom: 14px;

    label {
      display: block;
      margin-bottom: 6px;
      font-weight: 500;
    }

    input,
    textarea {
      width: 100%;
      padding: 8px 10px;
      border: 1px solid #bbb;
      border-radius: 4px;
    }
  }

  .form-group-inline {
    margin-bottom: 14px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .preview {
    margin-top: 8px;
    img {
      max-width: 100%;
      max-height: 150px;
      border: 1px solid #ddd;
      border-radius: 6px;
      object-fit: cover;
    }
  }

  .btn-group {
    display: flex;
    gap: 10px;

    button {
      flex: 1;
      padding: 10px;
      border: none;
      border-radius: 4px;
      font-weight: 600;
      cursor: pointer;

      &:first-child {
        background-color: #4a90e2;
        color: white;
      }

      &:last-child {
        background-color: #ccc;
      }
    }
  }
}
</style>
