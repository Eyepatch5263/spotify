import { axiosInstance } from "@/lib/axios";
import { getErrorMessage } from "@/lib/errors";
import { create } from "zustand";

interface AuthStore {
  isAdmin: boolean;
  error: string | null;
  isLoading: boolean;
  checkAdminStatus: () => Promise<void>;
  reset: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  isAdmin: false,
  error: null,
  isLoading: false,
  checkAdminStatus: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await axiosInstance.get<{ admin: boolean }>("/admin/check");
      set({ isAdmin: response.data.admin });
    } catch (error: unknown) {
      set({ error: getErrorMessage(error, "Unable to check admin permissions") });
    } finally {
      set({ isLoading: false });
    }
  },
  reset: () => set({ isAdmin: false, error: null, isLoading: false }),
}));
