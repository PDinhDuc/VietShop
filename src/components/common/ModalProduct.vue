<template>
  <div class="modal-backdrop" @click.self="onCancel">
    <div class="modal-content">
      <h3>{{ isEdit ? "Sửa sản phẩm" : "Thêm sản phẩm mới" }}</h3>
      <form @submit.prevent="onSubmit">
        <div class="form-group">
          <label for="title">Tên sản phẩm</label>
          <input
            id="title"
            v-model="form.title"
            type="text"
            placeholder="Nhập tên sản phẩm"
            required
          />
        </div>

        <div class="form-group">
          <label for="price">Giá</label>
          <input
            id="price"
            v-model.number="form.price"
            type="number"
            min="0"
            step="1000"
            placeholder="Nhập giá"
            required
          />
        </div>

        <div class="form-group">
          <label for="stock">Số lượng tồn kho</label>
          <input
            id="stock"
            v-model.number="form.stock"
            type="number"
            min="0"
            step="1"
            placeholder="Nhập số lượng tồn"
            required
          />
        </div>

        <div class="form-group">
          <label for="description">Mô tả</label>
          <textarea
            id="description"
            v-model="form.description"
            placeholder="Mô tả sản phẩm"
            rows="3"
          ></textarea>
        </div>

        <div class="form-group">
          <label for="status">Trạng thái</label>
          <select id="status" v-model="form.status" required>
            <option disabled value="">Chọn trạng thái</option>
            <option
              v-for="(label, key) in statusOptions"
              :key="key"
              :value="key"
            >
              {{ label }}
            </option>
          </select>
        </div>

        <div class="actions">
          <button type="button" class="btn-cancel" @click="onCancel">
            Huỷ
          </button>
          <button type="submit" class="btn-save">
            {{ isEdit ? "Lưu" : "Thêm" }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, reactive, toRefs, watch } from "vue";
import type { Product } from "@/types/product";
import { ProductState } from "@/types/product";

const props = defineProps<{
  product: Product | null;
  category_id: string
}>();

const emit = defineEmits<{
  (e: "save", product: ProductForm): void;
  (e: "cancel"): void;
}>();

interface ProductForm {
  id?: string;
  categoryId: string;
  title: string;
  price: number;
  stock: number;
  description?: string;
  status: keyof typeof ProductState;
}

const isEdit = props.product !== null;

const form = reactive<ProductForm>({
  id: props.product?.id,
  categoryId: props.category_id,
  title: props.product?.title || "",
  price: props.product?.price || 0,
  stock: (props.product as any)?.stock || 0,
  description: props.product?.description || "",
  status: (props.product?.status as keyof typeof ProductState),
});

watch(
  () => props.product,
  (newVal) => {
    if (newVal) {
      form.id = newVal.id;
      form.categoryId =  props.category_id;
      form.title = newVal.title;
      form.price = newVal.price;
      form.stock = (newVal as any).stock || 0;
      form.description = newVal.description || "";
      form.status = (newVal.status as keyof typeof ProductState);
    } else {
      form.id = undefined;
      form.title = "";
      form.price = 0;
      form.stock = 0;
      form.description = "";
      form.status = "DRAFT";
    }
  }
);

const statusOptions = ProductState;

function onSubmit() {
  if (!form.title.trim()) {
    alert("Vui lòng nhập tên sản phẩm");
    return;
  }
  if (form.price < 0) {
    alert("Giá không hợp lệ");
    return;
  }
  if (form.stock < 0) {
    alert("Số lượng tồn không hợp lệ");
    return;
  }
  if (!form.status) {
    alert("Vui lòng chọn trạng thái");
    return;
  }

  emit("save", { ...form });
}

function onCancel() {
  emit("cancel");
}

</script>

<style scoped lang="scss">
.modal-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

.modal-content {
  background: white;
  padding: 25px 30px;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0,0,0,0.2);
  min-width: 340px;
  max-width: 90vw;
  animation: fadeIn 0.25s ease-out;

  h3 {
    margin-top: 0;
    font-weight: 600;
    font-size: 18px;
    color: #333;
    text-align: center;
  }

  form {
    display: flex;
    flex-direction: column;

    .form-group {
      margin-bottom: 15px;
      display: flex;
      flex-direction: column;

      label {
        margin-bottom: 6px;
        font-weight: 600;
        color: #555;
      }

      input,
      select,
      textarea {
        padding: 8px 12px;
        font-size: 14px;
        border-radius: 6px;
        border: 1px solid #ccc;
        outline: none;
        transition: border-color 0.2s ease-in-out;

        &:focus {
          border-color: #4cafef;
        }
      }

      textarea {
        resize: vertical;
      }
    }

    .actions {
      display: flex;
      justify-content: flex-end;
      gap: 10px;

      button {
        cursor: pointer;
        padding: 8px 18px;
        border: none;
        border-radius: 6px;
        font-weight: 600;
        font-size: 14px;
        transition: all 0.2s ease;

        &.btn-cancel {
          background-color: #b0bec5;
          color: white;

          &:hover {
            background-color: #90a4ae;
          }
        }

        &.btn-save {
          background-color: #4cafef;
          color: white;

          &:hover {
            background-color: #2196f3;
          }
        }
      }
    }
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
</style>
