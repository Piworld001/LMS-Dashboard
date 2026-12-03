import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getStudents } from "../services/api";

export const useStudentStore = create(
  persist(
    (set, get) => ({
      students: [],
      loaded: false,      // saved: has the first load from the API happened?
      loadStatus: "idle", // not saved: "idle" | "loading" | "error"

      // Loads students from the API the first time only
      fetchStudents: async () => {
        if (get().loaded || get().loadStatus === "loading") return;

        set({ loadStatus: "loading" });
        try {
          const students = await getStudents();
          set({ students, loaded: true, loadStatus: "idle" });
        } catch {
          set({ loadStatus: "error" });
        }
      },

      addStudent: (student) => {
        const email = student.email.trim().toLowerCase();

        if (get().students.some((s) => s.email.toLowerCase() === email)) {
          return { success: false, message: "A student with this email already exists." };
        }

        const nextId = Math.max(0, ...get().students.map((s) => s.id)) + 1;
        set((state) => ({
          students: [...state.students, { ...student, email, id: nextId }],
        }));
        return { success: true };
      },

      updateStudent: (updated) => {
        const email = updated.email.trim().toLowerCase();

        if (get().students.some((s) => s.id !== updated.id && s.email.toLowerCase() === email)) {
          return { success: false, message: "A student with this email already exists." };
        }

        set((state) => ({
          students: state.students.map((s) =>
            s.id === updated.id ? { ...updated, email } : s
          ),
        }));
        return { success: true };
      },

      deleteStudent: (id) =>
        set((state) => ({ students: state.students.filter((s) => s.id !== id) })),
    }),
    {
      name: "lms_students",
      version: 1,
      // Save only the data, never the loading status
      partialize: (state) => ({ students: state.students, loaded: state.loaded }),
      // Data saved by the old version counts as already loaded, so it isn't overwritten
      migrate: (saved) => ({ ...saved, loaded: true }),
    }
  )
);