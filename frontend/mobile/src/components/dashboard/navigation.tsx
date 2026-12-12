import {
  BarChart3,
  CircleHelp,
  Flower2,
  House,
  Leaf,
  LogOut,
  Settings,
  User,
} from 'lucide-react-native';
import React from 'react';

import type { DashboardNavItem, DashboardNavKey } from '@/types/dashboard';

export const PRIMARY_NAV_ITEMS: readonly DashboardNavItem[] = [
  {
    key: 'home',
    label: 'Home',
    group: 'primary',
    implemented: true,
    route: '/home',
    pendingMessage: '',
  },
  {
    key: 'yoga',
    label: 'Yoga',
    group: 'primary',
    implemented: true,
    route: '/yoga',
    pendingMessage: '',
  },
  {
    key: 'wellness',
    label: 'Wellness',
    group: 'primary',
    implemented: true,
    route: '/wellness',
    pendingMessage: '',
  },
  {
    key: 'progress',
    label: 'Progress',
    group: 'primary',
    implemented: true,
    route: '/progress',
    pendingMessage: '',
  },
  {
    key: 'profile',
    label: 'Profile',
    group: 'primary',
    implemented: true,
    route: '/profile',
    pendingMessage: '',
  },
];

export const UTILITY_NAV_ITEMS: readonly DashboardNavItem[] = [
  {
    key: 'settings',
    label: 'Settings',
    group: 'utility',
    implemented: true,
    route: '/settings',
    pendingMessage: '',
  },
  {
    key: 'help',
    label: 'Help & Support',
    group: 'utility',
    implemented: true,
    route: '/help-support',
    pendingMessage: '',
  },
  {
    key: 'logout',
    label: 'Logout',
    group: 'utility',
    implemented: true,
    pendingMessage:
      'Session sign-out will be activated once backend authentication is connected.',
  },
];

export function renderDashboardNavIcon(key: DashboardNavKey, color: string, size = 20) {
  switch (key) {
    case 'home':
      return <House size={size} color={color} strokeWidth={1.9} />;
    case 'yoga':
      return <Flower2 size={size} color={color} strokeWidth={1.9} />;
    case 'wellness':
      return <Leaf size={size} color={color} strokeWidth={1.9} />;
    case 'progress':
      return <BarChart3 size={size} color={color} strokeWidth={1.9} />;
    case 'profile':
      return <User size={size} color={color} strokeWidth={1.9} />;
    case 'settings':
      return <Settings size={size} color={color} strokeWidth={1.9} />;
    case 'help':
      return <CircleHelp size={size} color={color} strokeWidth={1.9} />;
    case 'logout':
      return <LogOut size={size} color={color} strokeWidth={1.9} />;
  }
}
