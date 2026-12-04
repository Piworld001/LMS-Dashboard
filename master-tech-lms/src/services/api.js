import axios from "axios";

// One Axios instance for the whole app.
// For Django later, set VITE_API_URL=http://127.0.0.1:8000/api in a .env file.
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "https://jsonplaceholder.typicode.com",
});

const courseNames = ["Python", "React", "Django", "PostgreSQL"];
const statuses = ["Active", "Completed", "Inactive"];

// REAL request. The .map() reshapes the API's data into what our pages expect.
// With Django, this mapping is the only part that changes.
export async function getStudents() {
  const response = await api.get("/users");

  return response.data.map((user, index) => ({
    id: user.id,
    name: user.name,
    email: user.email.toLowerCase(),
    course: courseNames[index % courseNames.length], // filled in by us
    progress: (index * 17 + 10) % 101,               // filled in by us
    status: statuses[index % statuses.length],       // filled in by us
  }));
}

// MOCK request: same shape as a real one (async, takes time, returns data)
export async function getCourses() {
  await new Promise((resolve) => setTimeout(resolve, 600)); // fake network delay

  return [
    { id: 1, title: "Python", instructor: "Dr. Amara Okoye", duration: "8 weeks", enrolled: 320, status: "Active" },
    { id: 2, title: "React", instructor: "Daniel Reyes", duration: "6 weeks", enrolled: 280, status: "Active" },
    { id: 3, title: "Django", instructor: "Hana Sato", duration: "10 weeks", enrolled: 190, status: "Upcoming" },
    { id: 4, title: "PostgreSQL", instructor: "Tobias Lindqvist", duration: "4 weeks", enrolled: 120, status: "Draft" },
  ];
}

// ---------- Django backend ----------
export const djangoApi = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api",
});

// Attach the saved token to every request automatically
djangoApi.interceptors.request.use((config) => {
  const token = localStorage.getItem("lms_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Exchange username + password for tokens
export async function loginRequest(username, password) {
  const response = await djangoApi.post("/token/", { username, password });
  return response.data; // { access, refresh }
}

// Turns a Django error response into one readable message
export function getErrorMessage(error) {
  const data = error.response?.data;
  if (data && typeof data === "object") {
    const key = Object.keys(data)[0];
    const first = Array.isArray(data[key]) ? data[key][0] : data[key];
    return `${key}: ${first}`;
  }
  return "Cannot reach the server. Is Django running?";
}

// If the token is expired or invalid, log out and go to the login page
djangoApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && error.config.url !== "/token/") {
      localStorage.removeItem("lms_token");
      localStorage.removeItem("lms_refresh");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// ---------- Students ----------
export const fetchStudentsFromApi = async () => (await djangoApi.get("/students/")).data;
export const createStudentApi = async (student) => (await djangoApi.post("/students/", student)).data;
export const updateStudentApi = async (student) =>
  (await djangoApi.put(`/students/${student.id}/`, student)).data;
export const deleteStudentApi = (id) => djangoApi.delete(`/students/${id}/`);

// ---------- Courses ----------
export const fetchCoursesFromApi = async () => (await djangoApi.get("/courses/")).data;
export const createCourseApi = async (course) => (await djangoApi.post("/courses/", course)).data;