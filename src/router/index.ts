import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '@/views/auth/LoginView.vue'
import UserListView from '@/views/user/UserListView.vue'
import ForbiddenView from '@/views/error/ForbiddenView.vue'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/users' },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
      // meta là nơi gắn thông tin tuỳ ý vào route, guard sẽ đọc nó
      meta: { public: true },
    },
    {
      path: '/users',
      name: 'users',
      component: UserListView,
      // Khai báo quyền cần có để vào trang này
      meta: { permission: 'user:read' },
    },
    {
      path: '/forbidden',
      name: 'forbidden',
      component: ForbiddenView,
      meta: { public: true },
    },
  ],
})

// beforeEach chạy TRƯỚC mỗi lần chuyển trang. Trả về true là cho đi,
// trả về một object route là chuyển hướng sang chỗ khác.
router.beforeEach(async (to) => {
  const auth = useAuthStore()

  // Trang công khai thì cho qua ngay, không cần kiểm tra gì
  if (to.meta.public) return true

  // Chưa có token thì đá về trang đăng nhập
  if (!auth.isAuthenticated) return { name: 'login' }

  // Trường hợp tinh tế: người dùng vừa F5 lại trang.
  // Token còn trong localStorage nhưng store vừa khởi tạo lại nên authorities rỗng.
  // Phải hỏi lại backend, nếu không guard sẽ tưởng họ không có quyền nào.
  if (auth.authorities.length === 0) {
    try {
      await auth.fetchMe()
    } catch {
      // Token hỏng hoặc hết hạn, dọn sạch rồi bắt đăng nhập lại
      auth.logout()
      return { name: 'login' }
    }
  }

  // Đọc quyền yêu cầu từ meta của route đích
  const required = to.meta.permission as string | undefined
  if (required && !auth.hasPermission(required)) {
    return { name: 'login' }
  }

  return true // qua hết các cửa, cho vào
})

export default router