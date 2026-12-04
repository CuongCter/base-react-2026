import type { Role } from '@/config/roles'
import type { User, UserStatus } from '@/features/users'

/** Role -> permissions mapping. In a real app the backend decides this. */
export const ROLE_PERMISSIONS: Record<Role, string[]> = {
  admin: ['*'],
  editor: ['dashboard.view', 'users.read', 'users.create', 'users.update'],
  viewer: ['dashboard.view', 'users.read'],
}

export const DEMO_PASSWORD = 'Password@123'

const FIRST_NAMES = [
  'An',
  'Bình',
  'Chi',
  'Dũng',
  'Giang',
  'Hà',
  'Hải',
  'Hương',
  'Khánh',
  'Lan',
  'Linh',
  'Minh',
  'Nam',
  'Ngọc',
  'Phúc',
  'Quân',
  'Thảo',
  'Trang',
  'Tuấn',
  'Vy',
]
const LAST_NAMES = ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Vũ', 'Đặng', 'Bùi', 'Đỗ', 'Ngô']

function slugify(value: string) {
  return value.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase()
}

function seedUsers(): User[] {
  const base = Date.UTC(2026, 0, 1)
  const day = 24 * 60 * 60 * 1000

  const demo: User[] = (['admin', 'editor', 'viewer'] as const).map((role, i) => ({
    id: `u_${i + 1}`,
    name: `Demo ${role.charAt(0).toUpperCase()}${role.slice(1)}`,
    email: `${role}@example.com`,
    role,
    status: 'active',
    createdAt: new Date(base + i * day).toISOString(),
  }))

  const generated: User[] = Array.from({ length: 54 }, (_, i) => {
    const first = FIRST_NAMES[i % FIRST_NAMES.length] ?? 'An'
    const last = LAST_NAMES[(i * 7) % LAST_NAMES.length] ?? 'Nguyễn'
    const roles: Role[] = ['viewer', 'viewer', 'editor', 'viewer', 'admin']
    const statuses: UserStatus[] = ['active', 'active', 'active', 'inactive']
    return {
      id: `u_${i + 4}`,
      name: `${last} ${first}`,
      email: `${slugify(first)}.${slugify(last)}${i + 1}@example.com`,
      role: roles[i % roles.length] ?? 'viewer',
      status: statuses[i % statuses.length] ?? 'active',
      createdAt: new Date(base + (i + 3) * day * 3).toISOString(),
    }
  })

  return [...demo, ...generated]
}

/** In-memory database. Resets on page reload. */
export const db = {
  users: seedUsers(),
  nextId: 1000,
}

export function resetDb() {
  db.users = seedUsers()
  db.nextId = 1000
}
