

// import axios from "axios";
// import { BASE_URL } from "../baseurl";

// const axiosInstance = axios.create({
//   baseURL: BASE_URL,
//   headers: {
//     "Content-Type": "application/json",
//   },
//   withCredentials: true,
// });

// // ✅ Request interceptor
// axiosInstance.interceptors.request.use(
//   (config) => {
//     const adminToken = localStorage.getItem("adminToken");
//     const userToken = localStorage.getItem("userToken");

//     // if (config.useAdminToken && adminToken) {
//     //   config.headers.Authorization = `Bearer ${adminToken}`;
//     // } else if (adminToken) {
//     //   config.headers.Authorization = `Bearer ${adminToken}`;
//     // } else if (userToken) {
//     //   config.headers.Authorization = `Bearer ${userToken}`;
//     // }

//         if (config.useAdminToken && adminToken) {
//   config.headers.Authorization = `Bearer ${adminToken}`;
// } else if (userToken) {
//   config.headers.Authorization = `Bearer ${userToken}`;
// } else if (adminToken) {
//   config.headers.Authorization = `Bearer ${adminToken}`;
// }
 
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// // ✅ Response interceptor — sirf 401 pe auto logout + redirect
// axiosInstance.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     // ✅ Sirf 401 (Token expired/invalid) pe logout karo
//     // ❌ 400, 403, 404 pe logout nahi — woh normal errors hain
//     if (error.response?.status === 401) {
//       const adminToken = localStorage.getItem("adminToken");
//       const userToken = localStorage.getItem("userToken");

//       // ✅ Koi token nahi = public user, redirect mat karo
//       if (!adminToken && !userToken) {
//         return Promise.reject(error);
//       }

//       console.warn("Token expired — logging out");
//       localStorage.clear();

//       if (adminToken) {
//         window.location.href = "/admin-login";
//       } else {
//         window.location.href = "/login";
//       }
//     }

//     return Promise.reject(error);
//   }
// );

// export default axiosInstance;




import axios from "axios";
import { BASE_URL } from "../baseurl";
import { createMockAdapter } from "../mock/mockApi";

const mockAdapter = createMockAdapter();
axios.defaults.adapter = mockAdapter;

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
  adapter: mockAdapter,
});

// ✅ Request interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    const adminToken = localStorage.getItem("adminToken");
    const userToken = localStorage.getItem("userToken");

    // ✅ URL se detect karo — admin route hai ya user route
    const isAdminRoute =
      config.url?.includes("/admin") ||
      config.useAdminToken === true ||
      window.location.pathname.startsWith("/admin");

    if (isAdminRoute && adminToken) {
      config.headers.Authorization = `Bearer ${adminToken}`;
    } else if (userToken) {
      config.headers.Authorization = `Bearer ${userToken}`;
    } else if (adminToken) {
      config.headers.Authorization = `Bearer ${adminToken}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ Response interceptor — sirf 401 pe auto logout + redirect
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const adminToken = localStorage.getItem("adminToken");
      const userToken = localStorage.getItem("userToken");

      // ✅ Koi token nahi = public user, redirect mat karo
      if (!adminToken && !userToken) {
        return Promise.reject(error);
      }

      console.warn("Token expired — logging out");

      const isAdminRoute = window.location.pathname.startsWith("/admin");

      if (isAdminRoute) {
        localStorage.removeItem("adminToken");
        window.location.href = "/admin-login";
      } else {
        localStorage.removeItem("userToken");
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;