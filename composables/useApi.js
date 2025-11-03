import axios from "axios";
// import { useAuthStore } from '@/stores/auth';
export const useApi = () => {
  const baseURL = "https://dashboard.tammk.com/api/";

  if (process.client) {
    axios.defaults.headers.lang = localStorage.getItem("lang") || "ar";
  }
  let token = "";

  return axios.create({
    baseURL,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};