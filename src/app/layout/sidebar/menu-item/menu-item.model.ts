export interface MenuItem {
  id: string;
  label: string;
  icon?: string | null;
  route?: string | null;
  children?: MenuItem[];
}
