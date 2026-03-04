export interface NavItem {
  title: string;
  href?: string;
  description?: string;
  disabled?: boolean;
  external?: boolean;
  icon?: React.ReactNode;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

export type Navigation = (NavItem | NavGroup)[];

export const isNavGroup = (item: NavItem | NavGroup): item is NavGroup => {
  return "items" in item;
};

export const isNavItem = (item: NavItem | NavGroup): item is NavItem => {
  return "href" in item || "title" in item;
};
