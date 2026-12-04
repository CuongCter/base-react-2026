import { authHandlers } from './auth'
import { dashboardHandlers } from './dashboard'
import { usersHandlers } from './users'

export const handlers = [...authHandlers, ...usersHandlers, ...dashboardHandlers]
