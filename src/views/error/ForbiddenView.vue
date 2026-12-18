<script setup lang="ts">
// Trang hiện ra khi người dùng đã đăng nhập nhưng không đủ quyền vào route đó
</script>

<template>
  <div class="page">
    <h1>403 — Không đủ quyền</h1>
    <p>Tài khoản của bạn không có quyền truy cập trang này.</p>
    <RouterLink to="/users">Quay lại danh sách người dùng</RouterLink>
  </div>
</template>

<style scoped>
.page {
  max-width: 600px;
  margin: 4rem auto;
  text-align: center;
}
</style>
