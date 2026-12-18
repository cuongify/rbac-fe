<script setup lang="ts">
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { useAuthStore } from '@/stores/auth'
import { fetchUsers, deleteUser } from '@/api/users'
import type { UserResponse } from '@/types/user'

// Lấy store để hỏi "người đang đăng nhập có quyền gì"
const auth = useAuthStore()

// Danh sách user lấy từ API. ref([]) nghĩa là ban đầu rỗng.
const users = ref<UserResponse[]>([])
const loading = ref(false)
const errorMessage = ref('')

// Tải danh sách user từ backend
async function load() {
  loading.value = true
  errorMessage.value = ''
  try {
    users.value = await fetchUsers()
  } catch (error) {
    if (axios.isAxiosError(error)) {
      errorMessage.value = error.response?.data?.detail ?? 'Không tải được danh sách'
    } else {
      errorMessage.value = 'Không kết nối được tới máy chủ'
    }
  } finally {
    loading.value = false
  }
}

// Xoá một user, sau đó tải lại danh sách
async function onDelete(user: UserResponse) {
  // confirm() của trình duyệt: đơn giản, đủ dùng cho dự án học
  if (!confirm(`Xoá user "${user.username}"?`)) return
  try {
    await deleteUser(user.id)
    await load()
  } catch (error) {
    if (axios.isAxiosError(error)) {
      errorMessage.value = error.response?.data?.detail ?? 'Xoá thất bại'
    }
  }
}

// onMounted chạy một lần, ngay sau khi component được gắn vào trang
onMounted(load)
</script>

<template>
  <div class="page">
    <header class="bar">
      <h1>Quản lý người dùng</h1>
      <div>
        <!-- Hiện tên người đang đăng nhập, lấy từ store -->
        <span>{{ auth.username }}</span>
        <button @click="auth.logout(); $router.push('/login')">Đăng xuất</button>
      </div>
    </header>

    <!-- Nút này CHỈ hiện khi người dùng có quyền user:create.
         v-if không dựng thẻ ra DOM, khác với v-show chỉ ẩn bằng CSS. -->
    <button v-if="auth.hasPermission('user:create')">+ Thêm người dùng</button>

    <p v-if="loading">Đang tải...</p>
    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>

    <table v-if="!loading && users.length">
      <thead>
        <tr>
          <th>ID</th>
          <th>Tên đăng nhập</th>
          <th>Email</th>
          <th>Vai trò</th>
          <th>Trạng thái</th>
          <!-- Cả cột thao tác cũng ẩn luôn nếu không có quyền nào dùng tới nó -->
          <th v-if="auth.hasPermission('user:delete')">Thao tác</th>
        </tr>
      </thead>
      <tbody>
        <!-- v-for lặp qua từng phần tử. :key giúp Vue nhận ra dòng nào là dòng nào
             khi danh sách thay đổi, nhờ vậy cập nhật giao diện hiệu quả hơn. -->
        <tr v-for="user in users" :key="user.id">
          <td>{{ user.id }}</td>
          <td>{{ user.username }}</td>
          <td>{{ user.email }}</td>
          <!-- join(', ') nối mảng vai trò thành một chuỗi cho dễ đọc -->
          <td>{{ user.roles.join(', ') }}</td>
          <td>{{ user.enabled ? 'Hoạt động' : 'Đã khoá' }}</td>
          <td v-if="auth.hasPermission('user:delete')">
            <button @click="onDelete(user)">Xoá</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.page {
  max-width: 900px;
  margin: 2rem auto;
}
.bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 1rem;
}
th,
td {
  border: 1px solid #ddd;
  padding: 0.5rem;
  text-align: left;
}
.error {
  color: #c00;
}
</style>
