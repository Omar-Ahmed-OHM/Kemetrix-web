export const ROUTES = {
  home: "/",
  build: "/#build",
  how: "/#how",
  faq: "/#faq",
  delivery: "/#delivery",
  subscribe: "/subscribe",
  subscribeSuccess: "/subscribe/success",
  login: "/login",
} as const;

export const sectorBuildHref = (sector: string) => `/?sector=${sector}#build`;
