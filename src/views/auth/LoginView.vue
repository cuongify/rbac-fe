<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import axios from 'axios'

const router = useRouter()
const auth = useAuthStore()

// ref() tạo biến phản ứng: giá trị đổi thì giao diện tự cập nhật theo
const username = ref('')
const password = ref('')
const errorMessage = ref('')
const loading = ref(false)

async function onSubmit() {
  errorMessage.value = ''
  loading.value = true // khoá nút bấm, tránh người dùng bấm hai lần
  try {
    // Gọi action trong Pinia store, store lo việc lưu token
    await auth.login({ username: username.value, password: password.value })
    // Đăng nhập xong thì chuyển sang trang danh sách user
    router.push('/users')
  } catch (error) {
    // Đọc thông báo lỗi từ trường 'detail' của Problem Details mà backend trả về
    if (axios.isAxiosError(error)) {
      errorMessage.value = error.response?.data?.detail ?? 'Đăng nhập thất bại'
    } else {
      errorMessage.value = 'Không kết nối được tới máy chủ'
    }
  } finally {
    // Dù thành công hay thất bại cũng phải mở khoá nút
    loading.value = false
  }
}
</script>

<template>
  <!-- .prevent chặn hành vi mặc định của form là tải lại cả trang -->
  <form class="login-form" @submit.prevent="onSubmit">
    <h1>Đăng nhập</h1>

    <!-- v-model buộc ô nhập với biến ref: sửa bên nào thì bên kia tự đổi theo -->
    <input v-model="username" placeholder="Tên đăng nhập" required />
    <input v-model="password" type="password" placeholder="Mật khẩu" required />

    <!-- v-if chỉ dựng thẻ này khi errorMessage khác rỗng -->
    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>

    <!-- :disabled vô hiệu hoá nút trong lúc đang gửi request -->
    <button type="submit" :disabled="loading">
      {{ loading ? 'Đang xử lý...' : 'Đăng nhập' }}
    </button>
  </form>
</template>

<style scoped>
.login-form {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  max-width: 320px;
  margin: 4rem auto;
}
.error {
  color: #c00;
  margin: 0;
}
</style>
