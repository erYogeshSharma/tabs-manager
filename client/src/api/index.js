import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/admin",
});

API.interceptors.request.use((req) => {
  if (localStorage.getItem("user")) {
    req.headers.Authorization = `Bearer ${JSON.parse(localStorage.getItem("user")).token}`;
  }
  return req;
});

export const login = (form) => API.post(`/login`, form);
export const getUsers = () => API.get(`/users`);
