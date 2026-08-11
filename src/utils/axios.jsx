import axios from "axios";

const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    timeout: 30000,
    withCredentials: true,
});


// Request interceptor
axiosInstance.interceptors.request.use(
    (config) => {

        const token =
            sessionStorage.getItem("accessToken") ||
            localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },

    (error) => {
        return Promise.reject(error);
    }
);


// Response interceptor
axiosInstance.interceptors.response.use(
    (response) => {
        return response;
    },

    (error) => {

        if (error.response) {

            if (error.response.status === 401) {
                // Token expired / unauthorized

                localStorage.removeItem("token");

                // Optional:
                // window.location.href = "/signin";
            }

        } else if (error.request) {

            console.error(
                "No response received from server"
            );

        } else {

            console.error(
                "Axios Error:",
                error.message
            );
        }

        return Promise.reject(error);
    }
);


export default axiosInstance;