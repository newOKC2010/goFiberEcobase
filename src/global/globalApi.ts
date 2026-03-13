export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN_REQUEST: '/auth/req',
    LOGIN_VERIFY: '/auth/verify',
    REGISTER: '/auth/register',
    STATUS: '/auth/status',
  },
  WATER_DASHBOARD: {
    AVERAGE: '/dashboard-water/average',
    SUM: '/dashboard-water/sum',
    STATUS: '/dashboard-water/status',
    DAILY: '/dashboard-water/daily',
  },
  WATER_MANAGE: {
    VIEWS: '/ecobase-water/views',
    ADD: '/ecobase-water/add',
    UPDATE: '/ecobase-water/update',
  },
}