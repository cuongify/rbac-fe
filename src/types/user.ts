// Khớp với UserResponse bên Java
export interface UserResponse {
  id: number
  username: string
  email: string
  enabled: boolean
  createdAt: string // Java trả OffsetDateTime, sang JSON thành chuỗi ISO-8601
  roles: string[]
}

// Khớp với CreateUserRequest bên Java
export interface CreateUserRequest {
  username: string
  email: string
  password: string
  roles: string[]
}