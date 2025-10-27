import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from '@mui/material/styles'
import { CssBaseline } from '@mui/material'
import { useSelector } from 'react-redux'

import DashboardLayout from './layouts/DashboardLayout'
import DashboardPage from './pages/dashboard/DashboardPage'
import AnalyticsPage from './pages/dashboard/AnalyticsPage'
import UsersPage from './pages/dashboard/UsersPage'
import SettingsPage from './pages/dashboard/SettingsPage'
import NotFoundPage from '@components/pages/NotFoundPage'
import { RootState } from './store'
import { createAppTheme } from './styles/theme'

const App: React.FC = () => {
  const { theme: themeMode } = useSelector((state: RootState) => state.ui)
  const theme = createAppTheme(themeMode)

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={
          <DashboardLayout>
            <DashboardPage />
          </DashboardLayout>
        } />
        <Route path="/analytics" element={
          <DashboardLayout>
            <AnalyticsPage />
          </DashboardLayout>
        } />
        <Route path="/users" element={
          <DashboardLayout>
            <UsersPage />
          </DashboardLayout>
        } />
        <Route path="/settings" element={
          <DashboardLayout>
            <SettingsPage />
          </DashboardLayout>
        } />
        <Route path="*" element={
          <DashboardLayout>
            <NotFoundPage />
          </DashboardLayout>
        } />
      </Routes>
    </ThemeProvider>
  )
}

export default App