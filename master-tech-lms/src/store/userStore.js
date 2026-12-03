import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useUserStore = create(
  persist(
    (set) => ({
      user: { name: "John Doe", email: "john@example.com", role: "Student" },

      // Merges the changes into the existing user
      updateUser: (updates) =>
        set((state) => ({ user: { ...state.user, ...updates } })),
    }),
    { name: "lms_user" } // localStorage key
  )
);