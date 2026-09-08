export const ROUTES = {
  home: '/',
  project: (slug = ':slug') => `/proyecto/${slug}`,
} as const;
