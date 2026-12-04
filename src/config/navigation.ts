import type { LinkProps } from '@tanstack/react-router'
import type { ParseKeys } from 'i18next'
import { BlocksIcon, LayoutDashboardIcon, UsersIcon, type LucideIcon } from 'lucide-react'

import { env } from './env'

import { PERMISSIONS, type PermissionCheck } from './permissions'

export interface NavItem {
  titleKey: ParseKeys<'common'>
  to: LinkProps['to']
  icon: LucideIcon
  /** Hidden from the menu when the user lacks this permission */
  permission?: PermissionCheck
  /** Feature flag: hidden when false (default: true) */
  enabled?: boolean
}

export interface NavGroup {
  titleKey: ParseKeys<'common'>
  items: NavItem[]
}

export const NAVIGATION: NavGroup[] = [
  {
    titleKey: 'nav.main',
    items: [
      {
        titleKey: 'nav.dashboard',
        to: '/dashboard',
        icon: LayoutDashboardIcon,
        permission: PERMISSIONS.dashboard.view,
      },
    ],
  },
  {
    titleKey: 'nav.management',
    items: [
      {
        titleKey: 'nav.users',
        to: '/users',
        icon: UsersIcon,
        permission: PERMISSIONS.users.read,
      },
    ],
  },
  {
    titleKey: 'nav.developer',
    items: [
      {
        titleKey: 'nav.components',
        to: '/components',
        icon: BlocksIcon,
        enabled: env.VITE_ENABLE_SHOWCASE,
      },
    ],
  },
]
