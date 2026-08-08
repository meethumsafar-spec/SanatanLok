import React, { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";

import SmoothScroll from "./components/SmoothScroll";
import ScrollToTop from "./components/ScrollToTop";
import BackToTop from "./components/BackToTop";
import Loader from "./components/Loader";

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

function App() {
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

          {/* 404 */}
          <Route path="*" element={<NotFound />} />

        </Routes>

      </Suspense>
    </>
  );
}

export default App;