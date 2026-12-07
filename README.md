# rbac-fe

Giao diện web (SPA) cho hệ thống quản lý người dùng có phân quyền **RBAC**: đăng nhập, quản lý user, ẩn/hiện chức năng và bảo vệ route theo role.

> Dự án học thực chiến Fullstack & DevOps. Backend API nằm ở repo [rbac-be](https://github.com/cuongify/rbac-be).

## Tech stack

| Thành phần | Công nghệ |
|---|---|
| Framework | Vue 3 (Composition API) |
| Build tool | Vite |
| Routing | Vue Router (route guard theo role) |
| State | Pinia |
| Gọi API | Axios |
| Đóng gói | Docker (build tĩnh, phục vụ bằng Nginx) |
| CI/CD | GitHub Actions |

## Yêu cầu môi trường

- Node.js 22 LTS trở lên, kèm npm
- Backend `rbac-be` đang chạy (mặc định `http://localhost:8080`)

## Chạy local

```bash
# 1. Cài dependencies đúng theo package-lock.json
npm ci

# 2. Tạo file cấu hình từ file mẫu
cp .env.example .env.local

# 3. Chạy dev server (http://localhost:5173)
npm run dev

# 4. Build bản production (output nằm trong dist/)
npm run build
```

## Biến môi trường

Vite chỉ đưa vào code những biến có tiền tố `VITE_`. Mọi biến này đều **công khai** trong trình duyệt, nên không bao giờ đặt bí mật ở đây.

| Biến | Ý nghĩa | Ví dụ |
|---|---|---|
| `VITE_API_BASE_URL` | Địa chỉ backend API | `http://localhost:8080/api` |

## Cấu trúc thư mục

TODO: bổ sung ở bước 1.3 (scaffold frontend).

## Quy ước branch & commit

TODO: bổ sung ở bước 1.1c.

## Repo liên quan

- Backend: [rbac-be](https://github.com/cuongify/rbac-be)
