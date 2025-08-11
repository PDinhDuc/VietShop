import { defineStore } from 'pinia'
import firebase from '@/api'
import type { Category, CategoryWithId, CategoryState } from '@/types/category'
import { firebaseToArray } from '@/helpers/firebaseToArray'

export const useCategoryStore = defineStore('category', {
  state: (): CategoryState => ({
    categories: [],
    loading: false,
    error: '',
  }),

  actions: {
    async fetchCategories() {
      try {
        this.loading = true
        const res = await firebase.get('/categories.json')
        const data = res.data as Record<string, Category> | null
        this.categories = firebaseToArray(data)
      } catch (err: any) {
        this.error = err.message || 'Lỗi khi lấy category'
      } finally {
        this.loading = false
      }
    },
    
    async createCategory(payload: Category) {
      try {
        const res = await firebase.post('/categories.json', payload)
        this.categories.push({ id: res.data.title, ...payload })
      } catch (err: any) {
        this.error = err.message || 'Lỗi khi tạo category'
      }
    },

    async updateCategory(id: string, payload: Partial<Category>) {
      try {
        await firebase.patch(`/categories/${id}.json`, payload)
        const index = this.categories.findIndex((cat) => cat.id === id)
        if (index !== -1) {
          this.categories[index] = { ...this.categories[index], ...payload }
        }
      } catch (err: any) {
        this.error = err.message || 'Lỗi khi cập nhật category'
      }
    },

    async deleteCategory(id: string | number) {
      try {
        await firebase.delete(`/categories/${id}.json`)
        this.categories = this.categories.filter((cat) => cat.id !== id)
        console.log(this.categories)
      } catch (err: any) {
        console.log(err)
        this.error = err.message || 'Lỗi khi xóa category'
      }
    },
  },
})
