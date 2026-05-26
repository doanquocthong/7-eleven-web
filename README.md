# Mini 7 - Eleven Website

## Tổng quan dự án

Đây là mini project được phát triển nhằm phục vụ bài test tuyển dụng vị trí Fresher Java Engineer tại 7-Eleven Vietnam.

Hệ thống mô phỏng website quản lý và đặt hàng sản phẩm theo mô hình đơn giản của 7-Eleven, bao gồm:

- Quản lý sản phẩm dành cho Admin
- Tạo đơn hàng dành cho User
- Quản lý đơn hàng dành cho Admin

Mục tiêu của project là xây dựng một hệ thống fullstack rõ ràng, dễ mở rộng, có tổ chức code sạch và đáp ứng đầy đủ các yêu cầu nghiệp vụ cơ bản.

---

# Giao Diện Sản Phẩm

## 1. Màn hình quản lý sản phẩm (Admin)

![Màn hình quản lý sản phẩm (Admin)](image-2.png)

---

## 2. Tính năng thêm / sửa sản phẩm

![Tính năng thêm / sửa sản phẩm](image-3.png)
---

## 3. Màn hình tạo đơn đặt hàng (User)

![Màn hình tạo đơn đặt hàng](image-4.png)

---

## 4. Màn hình xem đơn đặt hàng (Admin)

![Màn hình xem đơn đặt hàng (Admin)](image-5.png)

---

# 1. Phân Tích Business

## Bài toán

Hệ thống được xây dựng nhằm mô phỏng quy trình quản lý sản phẩm và đặt hàng cơ bản trong cửa hàng tiện lợi 7-Eleven.

Hệ thống cho phép:

- Admin quản lý sản phẩm (thêm, sửa, xóa)
- User lựa chọn sản phẩm và tạo đơn hàng
- Admin theo dõi danh sách đơn hàng đã được tạo

---

## Các chức năng chính

### Quản lý sản phẩm

- Hiển thị danh sách sản phẩm
- Thêm sản phẩm
- Cập nhật sản phẩm
- Xóa sản phẩm

### Tạo đơn hàng

- Chọn sản phẩm
- Thêm vào giỏ hàng
- Nhập thông tin khách hàng
- Tạo đơn hàng

### Quản lý đơn hàng

- Hiển thị danh sách đơn hàng
- Theo dõi tổng tiền
- Theo dõi trạng thái đơn hàng

---

# 2. Công Nghệ Sử Dụng

## Frontend

- NextJS
- TypeScript
- TailwindCSS
- Axios
- Lucide React

## Backend

- Spring Boot
- Spring Data JPA
- MySQL
- Lombok
- Maven

## Database

- MySQL

---

# 3. Kiến Trúc Hệ Thống

## Frontend

Frontend được xây dựng theo mô hình component-based bằng NextJS App Router.

Cấu trúc được chia rõ:

- Pages
- Components
- Services
- Types

Frontend chịu trách nhiệm:

- Hiển thị giao diện
- Gọi API
- Quản lý trạng thái dữ liệu
- Xử lý thao tác người dùng

---

## Backend

Backend được xây dựng theo mô hình RESTful API.

Cấu trúc được chia thành:

- Controller
- Service
- Repository
- Entity
- DTO
- Mapper
- Exception Handler

Backend chịu trách nhiệm:

- Xử lý business logic
- Validate dữ liệu
- Quản lý dữ liệu sản phẩm
- Quản lý đơn hàng
- Kết nối database

---

# 4. Mô Tả Frontend

## Các màn hình chính

### 1. Product Management

- Quản lý sản phẩm dành cho Admin
- CRUD sản phẩm
- Hiển thị danh sách sản phẩm

### 2. Create Order

- Hiển thị danh sách sản phẩm
- Chọn sản phẩm
- Tạo đơn hàng
- Tính tổng tiền

### 3. Order Management

- Hiển thị danh sách đơn hàng
- Hiển thị thông tin khách hàng
- Hiển thị tổng tiền đơn hàng

---

# 5. Mô Tả Backend

## Kiến trúc Backend
Backend được tổ chức theo hướng **clean structure** nhằm giúp:
* **Dễ maintain** (bảo trì)
* **Dễ mở rộng** hệ thống về sau
* **Tách biệt trách nhiệm** rõ ràng giữa các tầng dữ liệu

---

## Cấu trúc thư mục Backend
```text
backend
│
├── controller
├── service
├── repository
├── entity
├── dto
│   ├── request
│   └── response
├── mapper
├── exception
└── config
```

## Các API chính

### Product APIs
| Method | Endpoint | Chức năng |
| :--- | :--- | :--- |
| **GET** | `/api/products` | Lấy danh sách sản phẩm |
| **POST** | `/api/admin/products` | Tạo sản phẩm |
| **PUT** | `/api/admin/products/{id}` | Cập nhật sản phẩm |
| **DELETE** | `/api/admin/products/{id}` | Xóa sản phẩm |

### Order APIs
| Method | Endpoint | Chức năng |
| :--- | :--- | :--- |
| **POST** | `/api/orders` | Tạo đơn hàng |
| **GET** | `/api/admin/orders` | Lấy danh sách đơn hàng |

# 6. Thiết Kế Database

## Các bảng chính

### 1. Bảng Product (Sản phẩm)
| Field | Kiểu dữ liệu | Mô tả |
| :--- | :--- | :--- |
| **id** | `BIGINT` | Khóa chính, tự động tăng |
| **name** | `VARCHAR(255)` | Tên sản phẩm |
| **description** | `TEXT` | Mô tả chi tiết sản phẩm |
| **price** | `DECIMAL(12,2)` | Giá bán sản phẩm |
| **stock** | `INTEGER` | Số lượng hàng tồn kho |
| **image_url** | `VARCHAR(500)` | Đường dẫn hình ảnh sản phẩm |
| **is_active** | `BOOLEAN` | Trạng thái kinh doanh (Ẩn/Hiện) |

### 2. Bảng Orders (Đơn hàng)
| Field | Kiểu dữ liệu | Mô tả |
| :--- | :--- | :--- |
| **id** | `BIGINT` | Khóa chính, tự động tăng |
| **customer_name** | `VARCHAR(255)` | Tên khách hàng |
| **customer_phone** | `VARCHAR(20)` | Số điện thoại khách hàng |
| **total_amount** | `DECIMAL(12,2)` | Tổng giá trị đơn hàng |
| **status** | `VARCHAR(50)` | Trạng thái đơn hàng (Mới, Đang xử lý,...) |
| **created_at** | `DATETIME` | Thời gian tạo đơn hàng |

### 3. Bảng Order Items (Chi tiết đơn hàng)
| Field | Kiểu dữ liệu | Ràng buộc / Mô tả |
| :--- | :--- | :--- |
| **id** | `BIGINT` | Khóa chính, tự động tăng |
| **order_id** | `BIGINT` | Khóa ngoại, liên kết với bảng `Orders(id)` |
| **product_id** | `BIGINT` | Khóa ngoại, liên kết với bảng `Product(id)` |
| **quantity** | `INTEGER` | Số lượng sản phẩm đặt mua |
| **price** | `DECIMAL(12,2)` | Giá sản phẩm tại thời điểm mua |
