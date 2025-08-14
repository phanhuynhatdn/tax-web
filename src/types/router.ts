export interface RouteConfig {
  path: string;
  name: string;
  icon: string;
}

export const ROUTES = {
  DASHBOARD: "/",
  PRODUCTS: "/products",
  ORDERS: "/orders",
  CUSTOMERS: "/customers",
  REPORTS: "/reports",
  TAX_DECLARATION: "/tax-declaration",
  SETTINGS: "/settings",
} as const;

export type RouteKeys = keyof typeof ROUTES;
export type RoutePaths = (typeof ROUTES)[RouteKeys];
