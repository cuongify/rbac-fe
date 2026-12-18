import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { http } from '@/api/http'
import type { LoginRequest, LoginResponse, MeResponse } from '@/types/auth'

export const useAuthStore = defineStore('auth', () => {
  // === STATE ===
  // Khởi tạo từ localStorage, để tải lại trang vẫn giữ được đăng nhập
  const token = ref<string | null>(localStorage.getItem('accessToken'))
  const username = ref<string | null>(null)
  const authorities = ref<string[]>([])

  // === GETTERS ===
  // Đã đăng nhập hay chưa, chỉ cần xem có token không
  const isAuthenticated = computed(() => token.value !== null)

  // === ACTIONS ===
  async function login(payload: LoginRequest) {
    const { data } = await http.post<LoginResponse>('/auth/login', payload)
    token.value = data.accessToken
    // Lưu xuống localStorage để interceptor và lần tải trang sau đọc được
    localStorage.setItem('accessToken', data.accessToken)
    // Lấy luôn thông tin quyền ngay sau khi đăng nhập
    await fetchMe()
  }

  async function fetchMe() {
    const { data } = await http.get<MeResponse>('/auth/me')
    username.value = data.username
    authorities.value = data.authorities
  }

  function logout() {
    // Đăng xuất phía client chỉ là vứt token đi. Server không lưu gì để mà xoá.
    token.value = null
    username.value = null
    authorities.value = []
    localStorage.removeItem('accessToken')
  }

  // Kiểm tra một quyền cụ thể, ví dụ hasPermission('user:delete')
  function hasPermission(permission: string): boolean {
    return authorities.value.includes(permission)
  }

  // Kiểm tra vai trò. Nhớ tiền tố ROLE_ mà bộ lọc JWT đã thêm vào.
  function hasRole(role: string): boolean {
    return authorities.value.includes(`ROLE_${role}`)
  }

  return { token, username, authorities, isAuthenticated,
           login, fetchMe, logout, hasPermission, hasRole }
})