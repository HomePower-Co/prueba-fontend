export const API_CONFIG = {
  BASE_URL: 'https://jsonplaceholder.typicode.com',
  ENDPOINTS: {
    USERS: '/users',
    USER_BY_ID: (id: number) => `/users/${id}`,
  },
} as const;

export const AVATAR_CONFIG = {
  BASE_URL: 'https://ui-avatars.com/api/',
  DEFAULT_PARAMS: {
    background: '007AFF',
    color: 'ffffff',
    size: '100',
  },
} as const;

export const APP_CONFIG = {
  COLORS: {
    PRIMARY: '#007AFF',
    SECONDARY: '#5856D6',
    SUCCESS: '#34C759',
    WARNING: '#FF9500',
    ERROR: '#FF3B30',
    BACKGROUND: '#F2F2F7',
    SURFACE: '#FFFFFF',
    TEXT_PRIMARY: '#000000',
    TEXT_SECONDARY: '#8E8E93',
  },
  SPACING: {
    XS: 4,
    SM: 8,
    MD: 16,
    LG: 24,
    XL: 32,
    XXL: 48,
  },
} as const;
