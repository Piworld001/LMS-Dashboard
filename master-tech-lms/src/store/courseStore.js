import { create } from "zustand";
import { fetchCoursesFromApi, createCourseApi, getErrorMessage } from "../services/api";

export const useCourseStore = create((set, get) => ({
  courses: [],
  loaded: false,
  loadStatus: "idle", // "idle" | "loading" | "error"

  fetchCourses: async () => {
    if (get().loadStatus === "loading") return;
    set({ loadStatus: "loading" });
    try {
      const courses = await fetchCoursesFromApi();
      set({ courses, loaded: true, loadStatus: "idle" });
    } catch {
      set({ loadStatus: "error" });
    }
  },

  addCourse: async (course) => {
    try {
      const created = await createCourseApi({ ...course, title: course.title.trim() });
      set((state) => ({ courses: [...state.courses, created] }));
      return { success: true };
    } catch (error) {
      return { success: false, message: getErrorMessage(error) };
    }
  },
}));