<template>
  <div v-if="visible" class="modal-backdrop" @click.self="$emit('cancel')">
    <div class="modal-content">
      <h3>Xác nhận xoá</h3>
      <p>{{ message }}</p>
      <div class="actions">
        <button class="btn-cancel" @click="$emit('cancel')">Huỷ</button>
        <button class="btn-delete" @click="$emit('confirm')">Xoá</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ visible: boolean; message: string }>()
defineEmits(['confirm', 'cancel'])
</script>

<style scoped lang="scss">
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
  padding: 20px 25px;
  border-radius: 10px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  min-width: 300px;
  max-width: 90vw;
  text-align: center;
  animation: fadeIn 0.25s ease-out;

  h3 {
    margin-top: 0;
    color: #d32f2f;
  }

  p {
    font-size: 15px;
    margin: 15px 0;
  }

  .actions {
    display: flex;
    justify-content: center;
    gap: 10px;

    button {
      padding: 8px 16px;
      border: none;
      border-radius: 6px;
      font-size: 14px;
      cursor: pointer;
      transition: all 0.2s ease;

      &.btn-cancel {
        background-color: #b0bec5;
        color: white;
      }

      &.btn-delete {
        background-color: #e53935;
        color: white;
      }

      &:hover {
        transform: scale(1.05);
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
