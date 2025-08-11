<template>
  <footer class="footer">
    <div class="footer__content">
      <p>© 2025 VietShop. All rights reserved.</p>
      <nav class="footer__nav">
        <a href="#" class="footer__link">Trang chủ</a>
        <a href="#" class="footer__link">Sản phẩm</a>
        <a href="#" class="footer__link">Liên hệ</a>
        <a href="#" class="footer__link">Chính sách bảo mật</a>
      </nav>
    </div>
  </footer>
</template>

<script lang="ts" setup>
// Nếu cần bạn có thể thêm props hoặc emits
</script>

<style lang="scss" scoped>
.footer {
  background-color: #1e88e5;
  color: white;
  padding: 20px 0;
  text-align: center;

  &__content {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 16px;
  }

  &__nav {
    margin-top: 12px;
    display: flex;
    justify-content: center;
    gap: 24px;

    .footer__link {
      color: white;
      text-decoration: none;
      font-weight: 500;
      transition: color 0.2s ease;

      &:hover {
        color: #ffcc00;
      }
    }
  }
}
</style>
