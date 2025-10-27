import React from 'react';
import {
  Breadcrumbs as MuiBreadcrumbs,
  Link,
  Typography,
  Box,
  Chip,
} from '@mui/material';
import {
  NavigateNext as NavigateNextIcon,
  Home as HomeIcon,
} from '@mui/icons-material';
import { useLocation, Link as RouterLink } from 'react-router-dom';
import { navigationConfig } from '../../config/navigation';

interface BreadcrumbItem {
  title: string;
  path: string;
  isActive: boolean;
}

const Breadcrumbs: React.FC = () => {
  const location = useLocation();
  
  const findBreadcrumbPath = (
    items: any[],
    currentPath: string,
    parentPath: string = ''
  ): BreadcrumbItem[] | null => {
    for (const item of items) {
      const fullPath = parentPath + item.path;
      
      if (fullPath === currentPath) {
        return [{ title: item.title, path: fullPath, isActive: true }];
      }
      
      if (item.children && item.children.length > 0) {
        const childResult = findBreadcrumbPath(item.children, currentPath, fullPath);
        if (childResult) {
          return [
            { title: item.title, path: fullPath, isActive: false },
            ...childResult,
          ];
        }
      }
    }
    return null;
  };

  const getBreadcrumbs = (): BreadcrumbItem[] => {
    const currentPath = location.pathname;
    
    // Always start with home
    const breadcrumbs: BreadcrumbItem[] = [
      { title: 'Home', path: '/dashboard', isActive: currentPath === '/dashboard' },
    ];
    
    // If we're not on the home page, find the breadcrumb path
    if (currentPath !== '/dashboard') {
      const foundPath = findBreadcrumbPath(navigationConfig, currentPath);
      if (foundPath) {
        // Remove the first item if it's the same as home
        const pathToAdd = foundPath[0].path === '/dashboard' ? foundPath.slice(1) : foundPath;
        breadcrumbs.push(...pathToAdd);
      } else {
        // Handle dynamic routes or unknown paths
        const pathSegments = currentPath.split('/').filter(Boolean);
        pathSegments.forEach((segment, index) => {
          const path = '/' + pathSegments.slice(0, index + 1).join('/');
          const title = segment.charAt(0).toUpperCase() + segment.slice(1);
          breadcrumbs.push({
            title,
            path,
            isActive: index === pathSegments.length - 1,
          });
        });
      }
    }
    
    return breadcrumbs;
  };

  const breadcrumbs = getBreadcrumbs();

  if (breadcrumbs.length <= 1) {
    return null; // Don't show breadcrumbs if there's only one item
  }

  return (
    <Box sx={{ mb: 3 }}>
      <MuiBreadcrumbs
        separator={<NavigateNextIcon fontSize="small" />}
        aria-label="breadcrumb"
        sx={{
          '& .MuiBreadcrumbs-separator': {
            color: 'text.secondary',
          },
        }}
      >
        {breadcrumbs.map((crumb, index) => {
          const isLast = index === breadcrumbs.length - 1;
          
          if (isLast || crumb.isActive) {
            return (
              <Box key={crumb.path} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                {index === 0 && <HomeIcon sx={{ fontSize: '1rem' }} />}
                <Chip
                  label={crumb.title}
                  size="small"
                  variant="filled"
                  color="primary"
                  sx={{
                    height: '24px',
                    fontSize: '0.75rem',
                    fontWeight: 500,
                  }}
                />
              </Box>
            );
          }
          
          return (
            <Link
              key={crumb.path}
              component={RouterLink}
              to={crumb.path}
              underline="hover"
              color="inherit"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                textDecoration: 'none',
                '&:hover': {
                  textDecoration: 'underline',
                },
              }}
            >
              {index === 0 && <HomeIcon sx={{ fontSize: '1rem' }} />}
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  fontWeight: 500,
                  '&:hover': {
                    color: 'primary.main',
                  },
                }}
              >
                {crumb.title}
              </Typography>
            </Link>
          );
        })}
      </MuiBreadcrumbs>
    </Box>
  );
};

export default Breadcrumbs;