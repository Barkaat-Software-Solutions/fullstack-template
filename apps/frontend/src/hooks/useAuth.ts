import { useSelector, useDispatch } from 'react-redux'
import { useCallback } from 'react'

import { RootState } from '@store/index'
import {
  loginStart,
  loginSuccess,
  loginFailure,
  logout as logoutAction,
} from '@store/slices/authSlice'
import { authService, LoginCredentials, RegisterData } from '@services/auth/authService'

export const useAuth = () => {
  const dispatch = useDispatch()
  const { user, token, isAuthenticated, isLoading, error } = useSelector(
    (state: RootState) => state.auth
  )

  const login = useCallback(
    async (credentials: LoginCredentials) => {
      try {
        dispatch(loginStart())
        const response = await authService.login(credentials)
        dispatch(loginSuccess(response))
        return response
      } catch (error: any) {
        dispatch(loginFailure(error.message || 'Login failed'))
        throw error
      }
    },
    [dispatch]
  )

  const register = useCallback(
    async (data: RegisterData) => {
      try {
        dispatch(loginStart())
        const response = await authService.register(data)
        dispatch(loginSuccess(response))
        return response
      } catch (error: any) {
        dispatch(loginFailure(error.message || 'Registration failed'))
        throw error
      }
    },
    [dispatch]
  )

  const logout = useCallback(async () => {
    try {
      await authService.logout()
      dispatch(logoutAction())
    } catch (error) {
      // Still logout locally even if API call fails
      dispatch(logoutAction())
      console.error('Logout error:', error)
    }
  }, [dispatch])

  const getCurrentUser = useCallback(async () => {
    try {
      return await authService.getCurrentUser()
    } catch (error) {
      // If getting current user fails, logout
      dispatch(logoutAction())
      throw error
    }
  }, [dispatch])

  const forgotPassword = useCallback(async (email: string) => {
    return await authService.forgotPassword(email)
  }, [])

  const resetPassword = useCallback(async (token: string, password: string) => {
    return await authService.resetPassword(token, password)
  }, [])

  const changePassword = useCallback(
    async (currentPassword: string, newPassword: string) => {
      return await authService.changePassword(currentPassword, newPassword)
    },
    []
  )

  return {
    // State
    user,
    token,
    isAuthenticated,
    isLoading,
    error,

    // Actions
    login,
    register,
    logout,
    getCurrentUser,
    forgotPassword,
    resetPassword,
    changePassword,
  }
}

export default useAuth