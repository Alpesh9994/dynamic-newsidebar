import { MenuItem } from "./menu-item/menu-item.model";


export const EXAMPLE_MENU: MenuItem[] = [
  { id: 'm-dashboard', label: 'Dashboard', icon: 'fa fa-th-large', route: '/dashboard' },

  {
    id: 'm-masters',
    label: 'Masters',
    icon: 'fa fa-user',
    children: [
      { id: 'm-gen', label: 'General', children: [
        {
          id: 'm-users',
          label: 'users',
          children: [
            { id: 'm-user', label: 'user' },
          ]
        },
        { id: 'm-vehicle', label: 'Vehicle' },
        { id: 'm-health', label: 'Health' }
      ] },
      {
        id: 'm-breeding',
        label: 'Breeding',
        children: [
          { id: 'm-bull', label: 'Bull' },
        ]
      },
      { id: 'm-vehicle', label: 'Vehicle' },
      { id: 'm-health', label: 'Health' }
    ]
  },

  { id: 'm-inventory', label: 'Inventory', icon: 'fa fa-archive' ,

    children: [
      { id: 'm-gen', label: 'General', children: [
        {
          id: 'm-breeding',
          label: 'Breeding',
          children: [
            { id: 'm-bull', label: 'Bull' },
          ]
        },
        { id: 'm-vehicle', label: 'Vehicle' },
        { id: 'm-health', label: 'Health' }
      ] },
      {
        id: 'm-breeding',
        label: 'Breeding',
        children: [
          { id: 'm-bull', label: 'Bull' },
        ]
      },
      { id: 'm-vehicle', label: 'Vehicle' },
      { id: 'm-health', label: 'Health' }
    ]
  },

  { id: 'm-breeding-service', label: 'Breeding Services', icon: 'fa fa-handshake' },

  { id: 'm-cattle', label: 'Cattle Management', icon: 'fa fa-paw' },

  { id: 'm-route', label: 'Route Management', icon: 'fa fa-route' }
];
