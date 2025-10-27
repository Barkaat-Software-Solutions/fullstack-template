import React from 'react';
import {
  Dashboard as DashboardIcon,
  Analytics as AnalyticsIcon,
  People as PeopleIcon,
  Settings as SettingsIcon,
  Assessment as AssessmentIcon,
  Person as PersonIcon,
  Group as GroupIcon,
  AccountCircle as AccountCircleIcon,
  Security as SecurityIcon,
  Notifications as NotificationsIcon,
  Palette as PaletteIcon,
  BarChart as BarChartIcon,
  PieChart as PieChartIcon,
  TrendingUp as TrendingUpIcon,
  Business as BusinessIcon,
  Report as ReportIcon,
} from '@mui/icons-material';

export interface NavigationItem {
  id: string;
  title: string;
  path: string;
  icon: React.ReactElement;
  children?: NavigationItem[];
  badge?: string | number;
  disabled?: boolean;
}

export const navigationConfig: NavigationItem[] = [
  {
    id: 'dashboard',
    title: 'Dashboard',
    path: '/dashboard',
    icon: <DashboardIcon />,
  },
  {
    id: 'analytics',
    title: 'Analytics',
    path: '/analytics',
    icon: <AnalyticsIcon />,
    children: [
      {
        id: 'analytics-overview',
        title: 'Overview',
        path: '/analytics',
        icon: <AssessmentIcon />,
      },
      {
        id: 'analytics-reports',
        title: 'Reports',
        path: '/analytics/reports',
        icon: <ReportIcon />,
      },
      {
        id: 'analytics-charts',
        title: 'Charts',
        path: '/analytics/charts',
        icon: <BarChartIcon />,
      },
      {
        id: 'analytics-trends',
        title: 'Trends',
        path: '/analytics/trends',
        icon: <TrendingUpIcon />,
      },
    ],
  },
  {
    id: 'users',
    title: 'Users',
    path: '/users',
    icon: <PeopleIcon />,
    badge: '5',
    children: [
      {
        id: 'users-list',
        title: 'All Users',
        path: '/users',
        icon: <GroupIcon />,
      },
      {
        id: 'users-profile',
        title: 'User Profiles',
        path: '/users/profiles',
        icon: <PersonIcon />,
      },
      {
        id: 'users-permissions',
        title: 'Permissions',
        path: '/users/permissions',
        icon: <SecurityIcon />,
      },
    ],
  },
  {
    id: 'business',
    title: 'Business',
    path: '/business',
    icon: <BusinessIcon />,
    children: [
      {
        id: 'business-overview',
        title: 'Overview',
        path: '/business',
        icon: <AssessmentIcon />,
      },
      {
        id: 'business-performance',
        title: 'Performance',
        path: '/business/performance',
        icon: <TrendingUpIcon />,
      },
      {
        id: 'business-insights',
        title: 'Insights',
        path: '/business/insights',
        icon: <PieChartIcon />,
      },
    ],
  },
  {
    id: 'settings',
    title: 'Settings',
    path: '/settings',
    icon: <SettingsIcon />,
    children: [
      {
        id: 'settings-profile',
        title: 'Profile',
        path: '/settings',
        icon: <AccountCircleIcon />,
      },
      {
        id: 'settings-security',
        title: 'Security',
        path: '/settings/security',
        icon: <SecurityIcon />,
      },
      {
        id: 'settings-notifications',
        title: 'Notifications',
        path: '/settings/notifications',
        icon: <NotificationsIcon />,
      },
      {
        id: 'settings-appearance',
        title: 'Appearance',
        path: '/settings/appearance',
        icon: <PaletteIcon />,
      },
    ],
  },
];

// Helper function to find navigation item by path
export const findNavigationItemByPath = (
  items: NavigationItem[],
  path: string
): NavigationItem | null => {
  for (const item of items) {
    if (item.path === path) {
      return item;
    }
    if (item.children) {
      const found = findNavigationItemByPath(item.children, path);
      if (found) {
        return found;
      }
    }
  }
  return null;
};

// Helper function to get navigation breadcrumbs
export const getNavigationBreadcrumbs = (
  items: NavigationItem[],
  currentPath: string,
  breadcrumbs: NavigationItem[] = []
): NavigationItem[] => {
  for (const item of items) {
    const newBreadcrumbs = [...breadcrumbs, item];
    
    if (item.path === currentPath) {
      return newBreadcrumbs;
    }
    
    if (item.children) {
      const found = getNavigationBreadcrumbs(item.children, currentPath, newBreadcrumbs);
      if (found.length > 0) {
        return found;
      }
    }
  }
  return [];
};

// Helper function to check if navigation item is active
export const isNavigationItemActive = (
  item: NavigationItem,
  currentPath: string
): boolean => {
  if (item.path === currentPath) {
    return true;
  }
  
  if (item.children) {
    return item.children.some(child => isNavigationItemActive(child, currentPath));
  }
  
  return false;
};

// Helper function to get all available paths
export const getAllNavigationPaths = (items: NavigationItem[]): string[] => {
  const paths: string[] = [];
  
  items.forEach(item => {
    paths.push(item.path);
    if (item.children) {
      paths.push(...getAllNavigationPaths(item.children));
    }
  });
  
  return paths;
};