import { create } from "zustand"
import { persist } from "zustand/middleware"
import Cookies from "js-cookie"

interface AuthState {
  isAuthenticated: boolean
  user: { id: number; email: string; name?: string } | null
  token: string | null
  login: (userData: { id: number; email: string; name?: string }, token: string) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,
      token: null,
      login: (user, token) => {
        Cookies.set("token", token, { expires: 7 }) // Save token in cookie
        set({ isAuthenticated: true, user, token })
      },
      logout: () => {
        Cookies.remove("token") // Remove token from cookie
        set({ isAuthenticated: false, user: null, token: null })
      },
    }),
    {
      name: "auth-storage", // name of item in the storage (must be unique)
    }
  )
)
