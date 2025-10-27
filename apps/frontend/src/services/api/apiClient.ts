import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios'

// Types
export interface ApiResponse<T = any> {
  data: T
  message?: string
  success: boolean
}

export interface ApiError {
  message: string
  code?: string
  details?: any
}

class ApiClient {
  private instance: AxiosInstance

  constructor(baseURL?: string) {
    this.instance = axios.create({
      baseURL: baseURL || import.meta.env.VITE_API_BASE_URL || '/api',
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    })

    this.setupInterceptors()
  }

  private setupInterceptors() {
    // Request interceptor
    this.instance.interceptors.request.use(
      (config) => {
        // Add auth token if available
        const token = localStorage.getItem('authToken')
        if (token) {
          config.headers.Authorization = `Bearer ${token}`
        }

        // Add request timestamp
        config.metadata = { startTime: new Date() }
        
        console.log(`🔄 ${config.method?.toUpperCase()} ${config.url}`)
        return config
      },
      (error) => {
        console.error('❌ Request error:', error)
        return Promise.reject(error)
      }
    )

    // Response interceptor
    this.instance.interceptors.response.use(
      (response: AxiosResponse) => {
        const duration = new Date().getTime() - response.config.metadata?.startTime?.getTime()
        console.log(`✅ ${response.config.method?.toUpperCase()} ${response.config.url} (${duration}ms)`)
        return response
      },
      (error) => {
        const duration = error.config?.metadata?.startTime 
          ? new Date().getTime() - error.config.metadata.startTime.getTime()
          : 0

        console.error(`❌ ${error.config?.method?.toUpperCase()} ${error.config?.url} (${duration}ms)`, error.response?.status)

        // Handle common errors
        if (error.response?.status === 401) {
          // Unauthorized - clear auth token and redirect to login
          localStorage.removeItem('authToken')
          window.location.href = '/login'
        }

        return Promise.reject(this.handleError(error))
      }
    )
  }

  private handleError(error: any): ApiError {
    if (error.response) {
      // Server responded with error status
      return {
        message: error.response.data?.message || 'An error occurred',
        code: error.response.data?.code || error.response.status.toString(),
        details: error.response.data,
      }
    } else if (error.request) {
      // Request was made but no response received
      return {
        message: 'Network error - please check your connection',
        code: 'NETWORK_ERROR',
      }
    } else {
      // Something else happened
      return {
        message: error.message || 'An unexpected error occurred',
        code: 'UNKNOWN_ERROR',
      }
    }
  }

  // HTTP Methods
  async get<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.instance.get(url, config)
    return response.data
  }

  async post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.instance.post(url, data, config)
    return response.data
  }

  async put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.instance.put(url, data, config)
    return response.data
  }

  async patch<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.instance.patch(url, data, config)
    return response.data
  }

  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.instance.delete(url, config)
    return response.data
  }

  // Utility methods
  setAuthToken(token: string) {
    localStorage.setItem('authToken', token)
    this.instance.defaults.headers.Authorization = `Bearer ${token}`
  }

  clearAuthToken() {
    localStorage.removeItem('authToken')
    delete this.instance.defaults.headers.Authorization
  }

  getBaseURL(): string {
    return this.instance.defaults.baseURL || ''
  }

  updateBaseURL(baseURL: string) {
    this.instance.defaults.baseURL = baseURL
  }
}

// Create and export a default instance
export const apiClient = new ApiClient()

// Export the class for custom instances
export default ApiClient

// Extend axios config interface to include metadata
declare module 'axios' {
  interface AxiosRequestConfig {
    metadata?: {
      startTime: Date
    }
  }
}