# Base React Admin

Khung dự án (base) cho ứng dụng **Admin / Dashboard** dạng SPA. Đã có sẵn xác thực JWT, phân quyền RBAC, đa ngôn ngữ, dark mode, bảng dữ liệu phía server và một module CRUD mẫu.

## Công nghệ

| Hạng mục        | Công nghệ                                                                          |
| --------------- | ---------------------------------------------------------------------------------- |
| Nền tảng        | React 19 (bật React Compiler), Vite 8, TypeScript 6 (strict)                       |
| Routing         | TanStack Router (định tuyến theo file, type-safe, search params kiểm tra bằng Zod) |
| UI              | Tailwind CSS v4, shadcn/ui (Radix), lucide-react, sonner                           |
| Dữ liệu         | TanStack Query (server state), Zustand (client state), Axios                       |
| Form            | React Hook Form + Zod 4                                                            |
| Bảng            | TanStack Table v9 (phân trang/sắp xếp phía server, đồng bộ URL)                    |
| i18n            | i18next + react-i18next (vi mặc định, en)                                          |
| Mock API        | MSW 3                                                                              |
| Kiểm thử        | Vitest 5 + Testing Library, Playwright                                             |
| Chất lượng code | ESLint 10 (flat config) + Prettier, Husky, lint-staged, commitlint                 |
| Triển khai      | Docker (multi-stage) + Nginx, GitHub Actions                                       |

## Bắt đầu

Yêu cầu: **Node ≥ 22.12** (khuyến nghị 24 LTS, xem `.nvmrc`) và **pnpm 10** (đã ghim trong `packageManager`).

```bash
corepack enable          # dùng đúng phiên bản pnpm đã ghim
pnpm install
pnpm dev                 # http://localhost:5173
```

Ở môi trường dev, API mặc định được giả lập bằng MSW (`VITE_ENABLE_MOCK=true` trong `.env.development`), nên không cần backend để chạy. Tài khoản demo (mật khẩu chung `Password@123`):

| Email                | Vai trò | Quyền                              |
| -------------------- | ------- | ---------------------------------- |
| `admin@example.com`  | admin   | `*` (toàn quyền)                   |
| `editor@example.com` | editor  | xem dashboard; xem, tạo, sửa users |
| `viewer@example.com` | viewer  | xem dashboard; xem users           |

## Scripts

| Lệnh                 | Mô tả                                                      |
| -------------------- | ---------------------------------------------------------- |
| `pnpm dev`           | Chạy dev server                                            |
| `pnpm build`         | Typecheck rồi build production vào `dist/`                 |
| `pnpm preview`       | Chạy thử bản build                                         |
| `pnpm typecheck`     | Kiểm tra kiểu TypeScript                                   |
| `pnpm lint`          | Chạy ESLint (`lint:fix` để tự sửa)                         |
| `pnpm format`        | Format code bằng Prettier (`format:check` để chỉ kiểm tra) |
| `pnpm test`          | Vitest ở chế độ watch                                      |
| `pnpm test:run`      | Chạy unit/component test một lần                           |
| `pnpm test:coverage` | Chạy test kèm báo cáo coverage                             |
| `pnpm test:e2e`      | Playwright E2E (tự khởi động dev server với mock)          |

Chạy E2E lần đầu: `pnpm exec playwright install chromium`.

## Biến môi trường

Vite nhúng các biến `VITE_*` vào bundle lúc build. Đừng đặt bí mật vào đây. Biến được kiểm tra bằng Zod ở [src/config/env.ts](src/config/env.ts), sai cấu hình thì app dừng ngay khi khởi động.

| Biến                   | Mặc định     | Ý nghĩa                                           |
| ---------------------- | ------------ | ------------------------------------------------- |
| `VITE_API_URL`         | (bắt buộc)   | Base URL của REST API                             |
| `VITE_ENABLE_MOCK`     | `false`      | Bật MSW để giả lập API trong trình duyệt          |
| `VITE_APP_NAME`        | `Base Admin` | Tên ứng dụng                                      |
| `VITE_ENABLE_DEVTOOLS` | `true`       | Hiện TanStack Query/Router devtools (chỉ khi dev) |
| `VITE_ENABLE_SHOWCASE` | `false`      | Bật trang thư viện component `/components`        |

Các file `.env.example`, `.env.development`, `.env.production` và `.env.test` chỉ chứa giá trị mặc định, không có bí mật, và được commit. Giá trị riêng của từng máy thì đặt trong `*.local` (đã gitignore).

## Cấu trúc thư mục

```
src/
├── app/            # App providers, router instance, devtools
├── routes/         # File-based routes (TanStack Router), sinh ra routeTree.gen.ts
│   ├── _auth/      # Trang cho khách (login), có layout riêng
│   └── _app/       # Trang cần đăng nhập (sidebar layout)
├── features/       # Mỗi feature: api/, components/, hooks/, schemas, types, index.ts
│   ├── auth/       # Đăng nhập, phiên, refresh token, RBAC (Can, usePermission, requirePermission)
│   ├── users/      # Module CRUD mẫu
│   ├── dashboard/
│   └── showcase/   # Thư viện component (/components): registry, docs, demos
├── components/
│   ├── ui/         # Component shadcn/ui (thêm bằng `pnpm dlx shadcn@latest add <name>`)
│   ├── layout/     # Sidebar, header, breadcrumb, theme/language switcher
│   ├── data-table/ # DataTable dùng chung (phân trang/sắp xếp phía server)
│   └── common/     # PageHeader, StatusPage, NotFound, ErrorFallback...
├── config/         # env, permissions, roles, navigation
├── lib/            # api client, query client, format, utils
├── hooks/          # Hook dùng chung
├── stores/         # Zustand store dùng chung (preferences)
├── i18n/           # Cấu hình i18next + locales/{vi,en}/*.json
├── mocks/          # MSW: handlers + db giả lập
└── test/           # Setup và tiện ích cho Vitest
tests/e2e/          # Playwright
```

Quy ước:

- Code dùng chung không import từ `features/`. Các feature dùng lẫn nhau qua `index.ts` của feature.
- Trong file route, import component/query **trực tiếp theo đường dẫn file** (không qua barrel `index.ts`) để code-splitting hoạt động.

## Các luồng chính

### Xác thực (JWT)

- **Access token** chỉ nằm trong memory (Zustand). **Refresh token** nằm trong cookie `httpOnly` do backend đặt.
- Khi mở app, `ensureSession()` gọi `POST /auth/refresh` rồi `GET /auth/me` để khôi phục phiên.
- Gặp 401: interceptor ([src/lib/api/client.ts](src/lib/api/client.ts)) chỉ refresh **một lần**, các request đang chờ được gửi lại với token mới. Nếu refresh thất bại, phiên kết thúc và người dùng được chuyển về `/login?redirect=<trang hiện tại>`.
- Khi logout chủ động, app về `/login` mà không gắn `redirect`.

Backend cần cung cấp các endpoint sau:

| Endpoint             | Yêu cầu                                                                       |
| -------------------- | ----------------------------------------------------------------------------- |
| `POST /auth/login`   | Body `{ email, password }`, trả `{ accessToken, user }` và set cookie refresh |
| `POST /auth/refresh` | Đọc cookie, trả `{ accessToken }`                                             |
| `GET /auth/me`       | Trả user kèm `permissions: string[]`                                          |
| `POST /auth/logout`  | Xoá cookie                                                                    |

Nếu backend khác origin với frontend, backend phải bật CORS với `credentials` và đặt cookie `SameSite` phù hợp. Cách đơn giản nhất là cho chạy cùng origin qua reverse proxy (xem [docker/nginx.conf](docker/nginx.conf)).

### Phân quyền (RBAC)

Permission là chuỗi `<resource>.<action>`, khai báo tập trung ở [src/config/permissions.ts](src/config/permissions.ts). Quyền `*` nghĩa là toàn quyền.

```tsx
// Chặn route
beforeLoad: ({ context }) => requirePermission(context.user, PERMISSIONS.users.read)

// Ẩn/hiện UI
<Can permission={PERMISSIONS.users.create}>...</Can>
const canDelete = usePermission(PERMISSIONS.users.delete)
```

Mỗi mục menu ở [src/config/navigation.ts](src/config/navigation.ts) có thể khai báo `permission`. Mục nào người dùng không có quyền sẽ tự ẩn.

## Thêm một feature mới (ví dụ `products`)

1. **Permission**: thêm `products: { read: 'products.read', ... }` vào `PERMISSIONS`.
2. **Feature**: tạo `src/features/products/` với `types.ts`, `schemas.ts`, `api/products-api.ts`, `api/queries.ts` (query keys + `queryOptions` + mutations), `components/`, `index.ts`. Có thể sao chép từ `features/users`.
3. **Route**: tạo `src/routes/_app/products/index.tsx` gồm `staticData.breadcrumb`, `validateSearch`, `beforeLoad` (kiểm tra quyền) và `loader`. File `routeTree.gen.ts` tự cập nhật khi chạy `pnpm dev`.
4. **Menu**: thêm mục vào `NAVIGATION`.
5. **i18n**: tạo `locales/{vi,en}/products.json` rồi khai báo trong [src/i18n/resources.ts](src/i18n/resources.ts). Key được kiểm tra kiểu, lấy tiếng Việt làm chuẩn.
6. **Mock** (tuỳ chọn): thêm handlers vào `src/mocks/handlers/` để làm UI trước khi có backend.

Thông báo lỗi của Zod dùng `zMessage('validation.xxx', params)` để được dịch theo ngôn ngữ hiện tại.

## Thư viện component (`/components`)

Trang nội bộ cho dev, mở ở mục **Developer → Components** trên sidebar. Mỗi component có ví dụ chạy thật, mã nguồn của ví dụ (tô màu bằng Shiki, có nút copy), lệnh cài đặt, bảng props và lưu ý khi dùng. Nội dung hướng dẫn viết bằng tiếng Việt.

- Bật/tắt bằng `VITE_ENABLE_SHOWCASE`: bật ở `.env.development`, **tắt ở `.env.production`**. Khi tắt, mục menu bị ẩn và route trả về 404. Code của trang luôn được tách chunk riêng nên không làm nặng bundle khởi động.
- Code ở tab **Code** được đọc trực tiếp từ file demo (`import.meta.glob` với `?raw`), nên ví dụ hiển thị và code mẫu luôn khớp nhau.

Thêm một component vào thư viện (ví dụ `progress`):

1. **Registry**: thêm mục vào `SHOWCASE_ENTRIES` trong [src/features/showcase/registry.ts](src/features/showcase/registry.ts) (`slug`, `name`, `category`, `source: 'ui' | 'app'`, `summary`). Thứ tự trong mảng chính là thứ tự trên menu và nút trước/sau.
2. **Demo**: tạo `src/features/showcase/demos/progress/basic.tsx` với `export default function ProgressBasicDemo()`. Viết như code thật trong dự án vì người đọc sẽ copy nguyên file.
3. **Tài liệu**: tạo `src/features/showcase/docs/progress.ts` export `doc: ComponentDoc` (mô tả, `importCode`, `install`, `demos: [{ file: 'progress/basic', title }]`, `props`, `notes`). Văn bản hỗ trợ `` `code` `` và `**đậm**`.

`showcase.test.tsx` kiểm tra registry, docs và demos khớp nhau (không thiếu, không thừa file) và render thử mọi demo. Thiếu bước nào thì test sẽ báo lỗi.

## Kiểm thử

- **Unit/component** (`*.test.ts(x)` nằm cạnh code): MSW chạy ở chế độ Node với cùng bộ handlers như khi dev. Xem [src/test/setup.ts](src/test/setup.ts) và `renderWithProviders` trong [src/test/utils.tsx](src/test/utils.tsx).
- **E2E** (`tests/e2e`): chạy trên dev server có bật mock, gồm đăng nhập/đăng xuất, giữ phiên sau khi reload, CRUD users, phân trang/sắp xếp qua URL, phân quyền viewer/editor, i18n và theme.

## Docker

```bash
# Production: gọi API thật tại /api (cần bật proxy /api trong docker/nginx.conf)
docker build -t base-react .

# Bản demo không cần backend: bật mock API
docker build -t base-react:demo --build-arg VITE_ENABLE_MOCK=true .

docker run --rm -p 8080:80 base-react:demo   # http://localhost:8080
```

Nginx đảm nhiệm SPA fallback, cache vĩnh viễn cho `/assets/*` (file có hash), `no-cache` cho `index.html`, gzip, các security header cơ bản và health check `/healthz`.

## CI

[.github/workflows/ci.yml](.github/workflows/ci.yml) chạy 3 job song song:

1. lint, format check, typecheck, unit test kèm coverage, build
2. E2E bằng Playwright (report được upload làm artifact)
3. build Docker image

## Quy ước commit

Theo [Conventional Commits](https://www.conventionalcommits.org/) (commitlint kiểm tra). Ví dụ: `feat(users): add bulk delete`, `fix(auth): handle expired refresh token`. Trước mỗi commit, lint-staged tự chạy ESLint và Prettier trên các file đã stage.

## Xử lý sự cố

**Windows: "Vitest failed to find the runner" hoặc font không được đóng gói.** Lỗi này xảy ra khi terminal mở ở đường dẫn có ký tự ổ đĩa viết thường (`d:\...`, VS Code đôi khi làm vậy), khiến Vite/Vitest nạp cùng một file dưới hai đường dẫn khác nhau. Hãy mở terminal ở `D:\...` (chữ hoa), ví dụ `cd D:\path\to\base-react`. `vite.config.ts` đã tự chuẩn hoá cho `vite dev/build`, nhưng CLI của Vitest thì không chuẩn hoá được.
