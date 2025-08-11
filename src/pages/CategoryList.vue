<template>
  <div class="contain">
    <div class="action-bar">
      <Search @update:search-query="handleSearch" />
      <button class="btn-add" @click="handleClick('add')">
        <font-awesome-icon :icon="['fas', 'plus']" />
        Add Category
      </button>
    </div>
    <table class="category-list">
      <thead>
        <tr>
          <th>STT</th>
          <th>ID</th>
          <th>Category Name</th>
          <th>Description</th>
          <th>Function</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(cat, index) in categoriesCurrentPage" :key="cat.id">
          <td>{{ (index + 1)+(currentPage-1)*itemPerPage}}</td>
          <td>{{ cat.id }}</td>
          <td>{{ cat.title }}</td>
          <td>{{ cat.description }}</td>
          <td>
            <button @click="handleClick('show', cat.id)">
              <font-awesome-icon :icon="['fas', 'eye']" />
            </button>
            <button @click="handleClick('edit', cat.id)">
              <font-awesome-icon :icon="['fas', 'pen-to-square']" />
            </button>
            <button @click="handleClick('delete', cat.id)">
              <font-awesome-icon :icon="['fas', 'trash']" />
            </button>
          </td>
        </tr>
      </tbody>
    </table>
    <Paginate
      :total-item="categories.length"
      :items-per-page="itemPerPage"
      :current-page="currentPage"
      @update:current-page="setCurrentPage"
    />

    <teleport to="body">
      <div v-if="isShowModal" class="modal-backdrop" @click.self="closeModal">
        <div class="modal-content">
          <ModalCategory
            :category="selectedCategory ? selectedCategory : null"
            @cancel="closeModal"
            @save="onSaveCategory"
          />
        </div>
      </div>
    </teleport>
  </div>
</template>

<script lang="ts" setup>
import { useRouter } from 'vue-router'
import { computed, onMounted, ref, watch } from 'vue'
import ModalCategory from '../components/common/ModalCategory.vue'
import type { CategoryWithId, Category } from '@/types/category'
import { useCategoryStore } from '@/stores/useCategory'
import Paginate from '@/components/specific/Paginate.vue'
import Search from '@/components/specific/Search.vue'
import ModalConfirm from '@/components/common/ModalConfirm.vue'
import { getCurrentInstance } from 'vue'

const router = useRouter()
const { proxy } = getCurrentInstance()

const selectedCategory = ref<CategoryWithId | null>(null)
const isShowModal = ref(false)
const currentPage = ref<number>(1)
const search = ref<string>('')
const itemPerPage = ref<number>(3)
const isShowConfirmModalDelete = ref<boolean>(false)

const categories = computed(() => useCategoryStore().categories)
const categoriesCurrentPage = computed(() => {
  let filtered = categories.value
  if (search.value.trim()) {
    const query = search.value.toLowerCase()
    filtered = filtered.filter((cat) => cat.title.toLowerCase().includes(query))
  }
  const start = (currentPage.value - 1) * itemPerPage.value
  const end = start + itemPerPage.value
  return filtered.slice(start, end)
})

const onSaveCategory = async (cat: any) => {
  if (cat.id) {
    useCategoryStore().updateCategory(cat.id, cat)
  } else {
    useCategoryStore().createCategory(cat)
  }
  selectedCategory.value = null
  isShowModal.value = false
}

const closeModal = () => {
  selectedCategory.value = null
  isShowModal.value = false
}
const handleClick = async (action: string, id?: string | number) => {
  if (action && action === 'add') {
    isShowModal.value = true
  } else if (action && action === 'show') {
    router.push({
      name: 'ProductPage',
      params: { categoryId: id },
    })
  } else if (action && action === 'edit') {
    isShowModal.value = true
    selectedCategory.value = categories.value.find((cat) => cat.id === id)
  } else if(action && action === 'delete'){
    const confirmed = await proxy.$confirm.show('Bạn có chắc chắn muốn xóa?')
    if (confirmed) {
      await useCategoryStore().deleteCategory(id)
    } else {
      console.log('cancel');
    }
  }
}

const setCurrentPage = (payload: number) => {
  currentPage.value = payload
}

const handleSearch = (searchQuery: string) => {
  search.value = searchQuery
}

const cancelDelete = () => {
  isShowConfirmModalDelete.value = false
  selectedCategory.value = null
}

const confirmDelete = async (id: string | number) => {
  await useCategoryStore().deleteCategory(id)
  isShowConfirmModalDelete.value = false
}

onMounted(async () => {
  await useCategoryStore().fetchCategories()
})
</script>

<style lang="scss" scoped>
.contain {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 70vh;
  padding: 0 20px;
  background: #f9f9fb;
  font-family: 'Segoe UI', sans-serif;
}

.action-bar {
  display: flex;
  justify-content: space-between;
}

.category-list {
  border-collapse: collapse;
  width: 100%;
  max-width: 1200px;
  background-color: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);

  th,
  td {
    padding: 12px 16px;
    border-bottom: 1px solid #eee;
    text-align: center;
    vertical-align: middle;
  }

  th {
    background-color: #fafafa;
    color: #444;
    font-weight: 600;
    text-transform: uppercase;
    font-size: 13px;
    letter-spacing: 0.5px;
  }

  tr:hover td {
    background-color: #f5f7fa;
  }

  td {
    color: #555;
    font-size: 14px;
  }
}

button {
  cursor: pointer;
  padding: 6px 10px;
  margin: 0 2px;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  transition: all 0.2s ease-in-out;

  &:hover {
    transform: scale(1.05);
  }

  &:first-child {
    background-color: #4cafef;
    color: white;
  }
  &:nth-child(2) {
    background-color: #ffb74d;
    color: white;
  }
  &:last-child {
    background-color: #e57373;
    color: white;
  }
}

.modal-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

.modal-content {
  background-color: white;
  padding: 25px 30px;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  min-width: 340px;
  max-width: 90vw;
  animation: fadeIn 0.25s ease-out;

  h3 {
    margin-top: 0;
    font-size: 18px;
    font-weight: 600;
    color: #333;
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 600px) {
  .category-list {
    font-size: 13px;
    th,
    td {
      padding: 8px;
    }
  }
}
</style>
