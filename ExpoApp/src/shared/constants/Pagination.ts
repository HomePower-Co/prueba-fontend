export const PAGINATION_CONFIG = {
  DEFAULT_PAGE_SIZE: 5, // Reducir para poder probar paginación con 10 usuarios
  INITIAL_PAGE: 1,
  LOAD_MORE_THRESHOLD: 3, // Cargar más cuando queden 3 elementos por ver
} as const;
