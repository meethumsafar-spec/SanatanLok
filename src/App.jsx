import React, { Suspense, lazy, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import SmoothScroll from "./components/SmoothScroll";
import ScrollToTop from "./components/ScrollToTop";
import BackToTop from "./components/BackToTop";
import Loader from "./components/Loader";
import { useAuth } from "./context/AuthContext";
import axios from "./utils/axios";
import Toast from "./utils/Toast";

// =====================================================
// Lazy Loaded Pages
// =====================================================

// Main Pages
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const OurVideos = lazy(() => import("./pages/OurVideos"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Campaigns = lazy(() => import("./pages/Campaign"));
const CampaignDetails = lazy(() => import("./pages/CampaignDetails"));
const ContactUs = lazy(() => import("./pages/ContactUs"));
const OurTeam = lazy(() => import("./pages/OurTeam"));

// Authentication
const SignIn = lazy(() => import("./pages/Auth/SignIn"));
const SignUp = lazy(() => import("./pages/Auth/SignUp"));
const Forgot = lazy(() => import("./pages/Auth/Forgot"));
const Verify = lazy(() => import("./pages/Auth/Verify"));

// Legal
const LegalDoc = lazy(() => import("./pages/LegalDoc"));
const PrivacyPolicy = lazy(() => import("./pages/legal/PrivacyPolicy"));
const TermsAndConditions = lazy(
  () => import("./pages/legal/TermsAndConditions")
);

// Programs
const Education = lazy(() => import("./pages/programs/Education"));
const Healthcare = lazy(() => import("./pages/programs/Healthcare"));

// Donation
const Donation = lazy(() => import("./pages/Donation"));

// 404
const NotFound = lazy(() => import("./pages/NotFound"));


const DashboardLayout = lazy(() => import("./layouts/DashboardLayout"));

// admin pages
const AdminDashboard = lazy(()=>import("./pages/admin/AdminDashboard"));
import LegalDocuments from "./pages/admin/LegalDocuments";
import OurVideosAdmin from "./pages/admin/OurVideos";
import GallaryAdmin from "./pages/admin/Gallary";
import CampaignAdmin from "./pages/admin/Campaign";
import UsersAdmin from "./pages/admin/Users";
import ProfileAdmin from "./pages/admin/Profile";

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
  }, [])
  return (
    <>
      {/* Global Components */}
      <ScrollToTop />
      <SmoothScroll />
      <BackToTop />

      {/* Lazy Loading */}
      <Suspense fallback={<Loader />}>

        <Routes>

          {/* Main */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />

          {/* Authentication */}
          <Route path="/auth/sign-in" element={<SignIn />} />
          <Route path="/auth/sign-up" element={<SignUp />} />
          <Route path="/auth/verify" element={<Verify />} />
          <Route
            path="/auth/forgot-password"
            element={<Forgot />}
          />

          {/* Content */}
          <Route path="/our-videos" element={<OurVideos />} />
          <Route path="/gallery" element={<Gallery />} />

          {/* Campaigns */}
          <Route path="/campaigns" element={<Campaigns />} />
          <Route
            path="/campaigns/:id"
            element={<CampaignDetails />}
          />

          {/* Legal */}
          <Route path="/legal" element={<LegalDoc />} />
          <Route
            path="/privacy-policy"
            element={<PrivacyPolicy />}
          />
          <Route
            path="/terms-conditions"
            element={<TermsAndConditions />}
          />

          {/* Contact / Team */}
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/our-team" element={<OurTeam />} />

          {/* Programs */}
          <Route
            path="/programs/education"
            element={<Education />}
          />

          <Route
            path="/programs/healthcare"
            element={<Healthcare />}
          />

          {/* Donation */}
          <Route
            path="/donation"
            element={<Donation />}
          />

          <Route
            path="/admin"
            element={<DashboardLayout role="admin" />}
          >
            <Route
              path="dashboard"
              element={<AdminDashboard />}
            />

            <Route
              path="legal-documents"
              element={<LegalDocuments />}
            />

             <Route
              path="videos"
              element={<OurVideosAdmin />}
            />

            <Route
              path="gallery"
              element={<GallaryAdmin />}
            />

             <Route
              path="campaigns"
              element={<CampaignAdmin />}
            />

            <Route
              path="users"
              element={<UsersAdmin />}
            />

            <Route
              path="profile"
              element={<ProfileAdmin />}
            />

          </Route>

          {/* 404 */}
          <Route path="*" element={<NotFound />} />

        </Routes>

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