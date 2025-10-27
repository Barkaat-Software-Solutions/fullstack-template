import React from 'react'
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
} from '@mui/material'
import { Home, DarkMode, LightMode } from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'

import { RootState } from '@store/index'
import { toggleTheme } from '@store/slices/uiSlice'

const Header: React.FC = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { theme } = useSelector((state: RootState) => state.ui)
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth)

  const handleHomeClick = () => {
    navigate('/')
  }

  const handleThemeToggle = () => {
    dispatch(toggleTheme())
  }

  return (
    <AppBar position="static" color="primary">
      <Toolbar>
        <IconButton
          edge="start"
          color="inherit"
          onClick={handleHomeClick}
          sx={{ mr: 2 }}
        >
          <Home />
        </IconButton>
        
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          React Base Template
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <IconButton color="inherit" onClick={handleThemeToggle}>
            {theme === 'light' ? <DarkMode /> : <LightMode />}
          </IconButton>

          {isAuthenticated ? (
            <>
              <Typography variant="body2" sx={{ mr: 2 }}>
                Welcome, {user?.name || 'User'}
              </Typography>
              <Button color="inherit" variant="outlined">
                Profile
              </Button>
              <Button color="inherit">
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button color="inherit">
                Login
              </Button>
              <Button color="inherit" variant="outlined">
                Sign Up
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  )
}

export default Header