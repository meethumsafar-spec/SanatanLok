import { Suspense, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import routes from "./navigation";
import SmoothScroll from "./components/SmoothScroll";
import ScrollToTop from "./components/ScrollToTop";
import BackToTop from "./components/BackToTop";
import Loader from "./components/Loader";
import { useAuth } from "./context/AuthContext";
import axios from "./utils/axios";
import Toast from "./utils/Toast";

function App() {
  const { accessToken, isAuthenticated, setAuthValue } = useAuth();
  const fetchProfile = async () => {
    try {
      if (!accessToken) return;
      const response = await axios.get("/user/profile", {
        "headers": {
          "Authorization": `Bearer ${accessToken}`
        }
      });
      const { success, message, data } = response?.data;
      if (!success) return Toast.error(message || "Invalid Token.");
      setAuthValue({ "user": data?.user });
    } catch (error) {
      Toast.error("Internal Server Error.", error?.message);
    }
  };
  useEffect(() => {
    fetchProfile();
  }, []);

  const renderRoutes = (routeList) =>
    routeList.map((route) => (
      <Route key={route.path} path={route.path} element={route.element}>
        {route.children && renderRoutes(route.children)}
      </Route>
    ));

  return (
    <>
      {/* Global Components */}
      <ScrollToTop />
      <SmoothScroll />
      <BackToTop />

      {/* Lazy Loading */}
      <Suspense fallback={<Loader />}>
        <Routes>{renderRoutes(routes)}</Routes>
      </Suspense>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="light"
      />
    </>
  );
}

export default App;