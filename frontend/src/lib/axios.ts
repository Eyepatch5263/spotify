import axios from "axios";

const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export const axiosInstance = axios.create({
  baseURL: apiBaseUrl.replace(/\/$/, ""),
  withCredentials: true,
});
