import { lazy } from "react";

const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const OurVideos = lazy(() => import("./pages/OurVideos"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Campaigns = lazy(() => import("./pages/Campaign"));
const CampaignDetails = lazy(() => import("./pages/CampaignDetails"));
const ContactUs = lazy(() => import("./pages/ContactUs"));
const OurTeam = lazy(() => import("./pages/OurTeam"));
const SignIn = lazy(() => import("./pages/Auth/SignIn"));
const SignUp = lazy(() => import("./pages/Auth/SignUp"));
const Forgot = lazy(() => import("./pages/Auth/Forgot"));
const ResetPassword = lazy(() => import("./pages/Auth/ResetPassword"));
const Verify = lazy(() => import("./pages/Auth/Verify"));
const UserProfile = lazy(() => import("./pages/user/Profile"));
const UserTransactions = lazy(() => import("./pages/user/Transactions"));
const LegalDoc = lazy(() => import("./pages/LegalDoc"));
const PrivacyPolicy = lazy(() => import("./pages/legal/PrivacyPolicy"));
const TermsAndConditions = lazy(() => import("./pages/legal/TermsAndConditions"));
const Education = lazy(() => import("./pages/programs/Education"));
const Healthcare = lazy(() => import("./pages/programs/Healthcare"));
const WomenEmpowerment = lazy(() => import("./pages/programs/WomenEmpowerment"));
const GavSeva = lazy(() => import("./pages/programs/GavSeva"));
const Donation = lazy(() => import("./pages/Donation"));
const MemberShip = lazy(() => import("./pages/MemberShip"));
const DonationRequested = lazy(() => import("./pages/DonationRequested"));
const NotFound = lazy(() => import("./pages/NotFound"));
const DashboardLayout = lazy(() => import("./layouts/DashboardLayout"));
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));
const LegalDocuments = lazy(() => import("./pages/admin/LegalDocuments"));
const OurVideosAdmin = lazy(() => import("./pages/admin/OurVideos"));
const GallaryAdmin = lazy(() => import("./pages/admin/Gallary"));
const CampaignAdmin = lazy(() => import("./pages/admin/Campaign"));
const UsersAdmin = lazy(() => import("./pages/admin/Users"));
const ProfileAdmin = lazy(() => import("./pages/admin/Profile"));
const DonationsAdmin = lazy(() => import("./pages/admin/Donations"));
const NotificationsAdmin = lazy(() => import("./pages/admin/Notifications"));
const PaymentMethod = lazy(() => import("./pages/PaymentMethod"));
const ProtectedRoute = lazy(() => import("./components/ProtectedRoute"));

const routes = [
  { path: "/", element: <Home /> },
  { path: "/about", element: <About /> },
  { path: "/auth/sign-in", element: <SignIn /> },
  { path: "/auth/sign-up", element: <SignUp /> },
  { path: "/auth/verify", element: <Verify /> },
  { path: "/auth/forgot-password", element: <Forgot /> },
  { path: "/auth/reset-password", element: <ResetPassword /> },
  { path: "/our-videos", element: <OurVideos /> },
  { path: "/gallery", element: <Gallery /> },
  { path: "/payment-provider", element: <PaymentMethod /> },
  { path: "/campaigns", element: <Campaigns /> },
  { path: "/campaigns/:id", element: <CampaignDetails /> },
  { path: "/legal", element: <LegalDoc /> },
  { path: "/user/profile", element: <UserProfile /> },
  { path: "/user/transactions", element: <UserTransactions /> },
  { path: "/privacy-policy", element: <PrivacyPolicy /> },
  { path: "/terms-conditions", element: <TermsAndConditions /> },
  { path: "/contact-us", element: <ContactUs /> },
  { path: "/our-team", element: <OurTeam /> },
  { path: "/programs/education", element: <Education /> },
  { path: "/programs/healthcare", element: <Healthcare /> },
  { path: "/programs/women-empowerment", element: <WomenEmpowerment /> },
  { path: "/programs/gau-seva", element: <GavSeva /> },
  { path: "/donation", element: <Donation /> },
  { path: "/verify-member/:id", element: <MemberShip /> },
  { path: "/donation-requested", element: <DonationRequested /> },
  {
    path: "/admin",
    element: (
      <ProtectedRoute requiredRole="admin">
        <DashboardLayout role="admin" />
      </ProtectedRoute>
    ),
    children: [
      { path: "dashboard", element: <AdminDashboard /> },
      { path: "legal-documents", element: <LegalDocuments /> },
      { path: "videos", element: <OurVideosAdmin /> },
      { path: "gallery", element: <GallaryAdmin /> },
      { path: "campaigns", element: <CampaignAdmin /> },
      { path: "users", element: <UsersAdmin /> },
      { path: "profile", element: <ProfileAdmin /> },
      { path: "donations", element: <DonationsAdmin /> },
      { path: "notifications", element: <NotificationsAdmin /> },
    ],
  },
  { path: "*", element: <NotFound /> },
];

export default routes;
