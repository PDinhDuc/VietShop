<template>
  <div class="contain">
    <div class="contain-head">
      <h2 class="title">Danh sách sản phẩm</h2>
      <div class="search-modal">
        <select class="option" v-model="currentQueryCategory" required>
          <option value="">Bỏ lọc theo Category</option>
          <option
            v-for="(cat, key) in listTitleCategory"
            :key="key"
            :value="cat.id"
          >
            {{ cat.title }}
          </option>
        </select>
        <input type="text" v-model="searchQuery" placeholder="Tìm kiếm..." class="search-input" />
          <SearchAutoComplete
            :items="products"
            :debounce-ms="300"
            idKey="id"
            placeholder="Tìm sản phẩm"
            @select="onSelect"
          />
      </div>
      <button class="btn-add" @click="handleClick('add')">
          <font-awesome-icon :icon="['fas', 'plus']" />
          Add Product
      </button>
    </div>
    <table class="product-list">
      <thead>
        <tr>
          <th>STT</th>
          <th>Tên sản phẩm</th>
          <th>Giá</th>
          <th>Mô tả</th>
          <th>Số lượng</th>
          <th>Trạng thái</th>
          <th>Chức năng</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(product, index) in productOfCurrentPage" :key="product.id">
          <td>{{ (index + 1)+(currentPage-1)*itemPerPage}}</td>
          <td>{{ product.title }}</td>
          <td>{{ formatPrice(product.price) }}</td>
          <td>{{ product.description }}</td>
          <td>{{ product.stock}}</td>
          <td>{{ product.status }}</td>
          <td>
            <button @click="handleClick('show', product.id)">
              <font-awesome-icon :icon="['fas', 'eye']" />
            </button>
            <button @click="handleClick('edit', product.id)">
              <font-awesome-icon :icon="['fas', 'pen-to-square']" />
            </button>
            <button @click="handleClick('delete', product.id)">
              <font-awesome-icon :icon="['fas', 'trash']" />
            </button>
          </td>
        </tr>
        <tr v-if="products.length === 0">
          <td colspan="4">Không có sản phẩm nào</td>
        </tr>
      </tbody>
    </table>
    <Paginate
      :total-item="products.length"
      :items-per-page="itemPerPage"
      :current-page="currentPage"
      @update:current-page="setCurrentPage"
    />
    <teleport to="body">
      <div v-if="isShowModal" class="modal-backdrop" @click.self="closeModal">
        <div class="modal-content">
          <ModalProduct
          :product="selectedProduct"
          :category_id = "categoryId"
          @cancel="closeModal"
          @save="onSubmit"
          />
        </div>
      </div>
    </teleport>
  </div>
</template>

<script setup lang="ts">
import {computed, ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import type { Product } from "@/types/product";
import { useProductStore } from "@/stores/useProduct";
import { useCategoryStore } from '@/stores/useCategory'
import ModalProduct from "@/components/common/ModalProduct.vue";
import SearchAutoComplete from "@/components/common/SearchAutoComplete.vue";
import Paginate from '@/components/specific/Paginate.vue'
import { useRouter } from "vue-router";
import { getCurrentInstance } from 'vue'

const { proxy } = getCurrentInstance()
const route = useRoute();
const router = useRouter()
const categoryId = ref<string>(route.params.categoryId as string)
const isShowModal = ref<boolean>(false)
const selectedProduct = ref<Product | null>(null)
const itemPerPage = ref<number>(5)
const currentPage = ref<number>(1)
const searchQuery = ref<string>('')
const resultSearch = ref<Product[]>([])

const listTitleCategory = computed(()=>{
  return useCategoryStore().categories.map(cat => {
    return {id: cat.id, title: cat.title}
  })
})
const currentQueryCategory = computed({
  get() {
    return categoryId.value
  },
  async set(newId: string) {
    categoryId.value = newId
    if(newId === ''){
      await useProductStore().fetchAllProducts()
    }else{
      await useProductStore().fetchProductsByCategory(newId)
      currentPage.value = 1
    }
  }
})
const products = computed(()=>useProductStore().products)
const productOfCurrentPage = computed(()=>{
  let filtered = products.value
  if(searchQuery.value.trim()){
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter((cat) => cat.title.toLowerCase().includes(query))
  }
  const start = (currentPage.value - 1) * itemPerPage.value
  const end = start + itemPerPage.value
  return resultSearch.value.length ? resultSearch.value : filtered.slice(start, end)
})

const handleClick = async (action: string, id?:string|number)=>{
  if (action && action === 'add') {
    isShowModal.value = true
  } else if (action && action === 'show') {
    router.push({
      name: 'product',
      params: { productId: id },
    })
  } else if (action && action === 'edit') {
    isShowModal.value = true
    selectedProduct.value = products.value.find((cat) => cat.id === id)
  } else {
    const confirmed = await proxy.$confirm.show('Bạn có chắc chắn muốn xóa?')
    if(confirmed){
      await useProductStore().deleteProduct(id)
    }
  }
}

const closeModal = ()=>{
  isShowModal.value = false
  selectedProduct.value = null
}

const onSubmit = async (payload: Product)=>{
  if (payload.id) {
    await useProductStore().updateProduct(payload.id, payload)
  } else {
    await useProductStore().addProduct(payload)
  }
  selectedProduct.value = null
  isShowModal.value = false
}

const setCurrentPage = (payload:number)=>{
  currentPage.value = payload
}

const formatPrice = (price: number) => {
  return price.toLocaleString("vi-VN", { style: "currency", currency: "VND" });
};

const onSelect = (item:Product)=>{
  resultSearch.value.push(item)
}

onMounted(async() => {
  await useCategoryStore().fetchCategories()
  await useProductStore().fetchProductsByCategory(categoryId.value);
});
</script>

<style scoped lang="scss">
.contain {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 70vh;
  padding: 0 20px;
  background: #f9f9fb;
  font-family: "Segoe UI", sans-serif;
}

.contain-head {
  display: flex;
  justify-content: space-around;
  max-height: 200px;
}

.title {
  margin-bottom: 20px;
  font-size: 20px;
  font-weight: 600;
  color: #333;
}

.product-list {
  border-collapse: collapse;
  width: 100%;
  max-width: 800px;
  background-color: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);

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

.search-modal {
  display: flex;
  max-height: 50px;
  position: relative;
  width: 100%;
  max-width: 500px;
  padding-top: 20px;
  margin: 0 auto;

}

@media (max-width: 600px) {
  .product-list {
    font-size: 13px;
    th, td {
      padding: 8px;
    }
  }
}
</style>
