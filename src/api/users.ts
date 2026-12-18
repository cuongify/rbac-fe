import { http } from '@/api/http'
import type { UserResponse, CreateUserRequest } from '@/types/user'

// Mỗi hàm ở đây bọc đúng một endpoint của backend.
// Gom lại một chỗ để component không phải biết đường dẫn API trông ra sao.

export async function fetchUsers(): Promise<UserResponse[]> {
  // http đã tự gắn token nhờ interceptor, ở đây không cần làm gì thêm
  const { data } = await http.get<UserResponse[]>('/users')
  return data
}

export async function createUser(payload: CreateUserRequest): Promise<UserResponse> {
  const { data } = await http.post<UserResponse>('/users', payload)
  return data
}

export async function deleteUser(id: number): Promise<void> {
  // Backend trả 204 No Content, nên không có dữ liệu để nhận
  await http.delete(`/users/${id}`)
}