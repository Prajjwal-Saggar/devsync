import axios from "axios";
import toast from "react-hot-toast";

export const authAxios = axios.create({
  baseURL: process.env.NEXT_PUBLIC_AUTH_URL,
  headers: { "Content-Type": "application/json" },
});

export const standupAxios = axios.create({
  baseURL: process.env.NEXT_PUBLIC_STANDUP_URL,
});

export const analyticsAxios = axios.create({
  baseURL: process.env.NEXT_PUBLIC_ANALYTICS_URL,
});

const attachToken = (config: any) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("devsync_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
};

const handleUnauthorized = (error: any) => {
  if (error.response?.status === 401) {
    if (typeof window !== "undefined") {
      localStorage.clear();
      window.location.href = "/login";
      toast.error("Session expired. Please log in again.");
    }
  }
  return Promise.reject(error);
};

standupAxios.interceptors.request.use(attachToken);
standupAxios.interceptors.response.use((response) => response, handleUnauthorized);

analyticsAxios.interceptors.request.use(attachToken);
analyticsAxios.interceptors.response.use((response) => response, handleUnauthorized);
