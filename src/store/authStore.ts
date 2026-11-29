import { create } from "zustand";
import { persist } from "zustand/middleware";
import { loginApi } from "../api/login";
import type { ILoginData, IUser } from "../types/auth";

interface IAuthStore {
  user: IUser | null;
  token: string | null;
  isAuthenticated: boolean;

  login: (data: ILoginData) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<IAuthStore>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      login: async (data) => {
        const response = await loginApi(data);

        localStorage.setItem("token", response.token);

        set({
          user: response.user,
          token: response.token,
          isAuthenticated: true,
        });
      },

      logout: () => {
        localStorage.removeItem("token");

        set({
          user: null,
          token: null,
          isAuthenticated: false,
        });
      },
    }),
    {
      name: "auth-storage",
    },
  ),
);
