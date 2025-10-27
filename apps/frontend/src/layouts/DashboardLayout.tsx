import React, { useState } from 'react';
import {
  Box,
  CssBaseline,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import Sidebar from '../components/navigation/Sidebar';
import TopBar from '../components/navigation/TopBar';
import Breadcrumbs from '../components/navigation/Breadcrumbs';

const DRAWER_WIDTH = 280;
const DRAWER_WIDTH_COLLAPSED = 80;

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'));
  const [sidebarOpen, setSidebarOpen] = useState(!isMobile);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleSidebarToggle = () => {
    if (isMobile) {
      setSidebarOpen(!sidebarOpen);
    } else {
      setSidebarCollapsed(!sidebarCollapsed);
    }
  };

  const handleSidebarClose = () => {
    if (isMobile) {
      setSidebarOpen(false);
    }
  };

  const drawerWidth = sidebarCollapsed ? DRAWER_WIDTH_COLLAPSED : DRAWER_WIDTH;

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <CssBaseline />
      
      {/* TopBar */}
      <TopBar
        onMenuClick={handleSidebarToggle}
        drawerWidth={isMobile ? 0 : drawerWidth}
      />
      
      {/* Sidebar */}
      <Sidebar
        open={sidebarOpen}
        collapsed={!isMobile && sidebarCollapsed}
        onClose={handleSidebarClose}
        drawerWidth={drawerWidth}
        isMobile={isMobile}
      />
      
      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          bgcolor: 'background.default',
          ml: 0, // Remove margin-left since Drawer variant="permanent" already takes space
          transition: theme.transitions.create(['margin'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.standard,
          }),
          pt: '64px', // TopBar height
          minHeight: '100vh',
        }}
      >
        <Box sx={{ p: 3 }}>
          <Breadcrumbs />
          {children}
        </Box>
      </Box>
    </Box>
  );
};

export default DashboardLayout;