// Dữ liệu gửi lên khi đăng nhập
export interface LoginRequest {
  username: string
  password: string
}

// Dữ liệu backend trả về sau khi đăng nhập thành công
export interface LoginResponse {
  accessToken: string // chuỗi JWT
  tokenType: string   // luôn là "Bearer"
  expiresIn: number   // số giây còn hiệu lực
}

// Kết quả của GET /api/auth/me
export interface MeResponse {
  username: string
  authorities: string[] // gồm cả ROLE_ADMIN lẫn user:read, user:delete...
}