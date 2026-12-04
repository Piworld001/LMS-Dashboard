import { create } from "zustand";
import {
  fetchStudentsFromApi,
  createStudentApi,
  updateStudentApi,
  deleteStudentApi,
  getErrorMessage,
} from "../services/api";

// No persist() now: Django's database is the source of truth
export const useStudentStore = create((set, get) => ({
  students: [],
  loaded: false,
  loadStatus: "idle", // "idle" | "loading" | "error"

  fetchStudents: async () => {
    if (get().loadStatus === "loading") return;
    set({ loadStatus: "loading" });
    try {
      const students = await fetchStudentsFromApi();
      set({ students, loaded: true, loadStatus: "idle" });
    } catch {
      set({ loadStatus: "error" });
    }
  },

  addStudent: async (student) => {
    try {
      const created = await createStudentApi({
        ...student,
        email: student.email.trim().toLowerCase(),
      });
      set((state) => ({ students: [...state.students, created] }));
      return { success: true };
    } catch (error) {
      return { success: false, message: getErrorMessage(error) };
    }
  },

  updateStudent: async (student) => {
    try {
      const saved = await updateStudentApi({
        ...student,
        email: student.email.trim().toLowerCase(),
      });
      set((state) => ({
        students: state.students.map((s) => (s.id === saved.id ? saved : s)),
      }));
      return { success: true };
    } catch (error) {
      return { success: false, message: getErrorMessage(error) };
    }
  },

  deleteStudent: async (id) => {
    try {
      await deleteStudentApi(id);
      set((state) => ({ students: state.students.filter((s) => s.id !== id) }));
      return { success: true };
    } catch (error) {
      return { success: false, message: getErrorMessage(error) };
    }
  },
}));