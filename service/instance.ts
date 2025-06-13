import axios, { type AxiosError } from "axios";

const instance = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  withCredentials: true,
});

instance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error: AxiosError) => {
    if (error.response) {
      if (process.env.NODE_ENV === "development") {
        console.error("Response error:", error.response.data);
      }
    } else if (error.request) {
      if (process.env.NODE_ENV === "development") {
        console.error("Request error:", error.request);
      }
    } else {
      if (process.env.NODE_ENV === "development") {
        console.error("Error:", error.message);
      }
    }
    return Promise.reject(error);
  }
);

export const get = <T>(url: string, params?: object, headers?: object) => {
  return instance
    .get<T>(url, { params, headers })
    .then((response) => response.data);
};
