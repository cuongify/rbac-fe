import axios from 'axios'

// Tạo một thể hiện axios riêng, thay vì dùng axios mặc định toàn cục
export const http = axios.create({
  // Lấy từ biến môi trường, nhờ vậy đổi địa chỉ backend không cần sửa code
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
})

// INTERCEPTOR GỬI ĐI: chạy trước mỗi request
http.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken')
  if (token) {
    // Tự gắn token, nhờ vậy không nơi nào trong ứng dụng phải nhớ làm việc này
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// INTERCEPTOR NHẬN VỀ: chạy sau mỗi phản hồi
http.interceptors.response.use(
  (response) => response, // thành công thì cho đi tiếp, không can thiệp
  (error) => {
    // 401 nghĩa là token hết hạn hoặc không hợp lệ, buộc đăng nhập lại
    if (error.response?.status === 401) {
      localStorage.removeItem('accessToken')
      // Dùng location thay vì router để chắc chắn xoá sạch mọi state cũ
      if (window.location.pathname !== '/login') {
        window.location.href = '/login'
      }
    }
    return Promise.reject(error) // vẫn ném lỗi ra cho nơi gọi xử lý tiếp
  },
)