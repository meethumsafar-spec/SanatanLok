const navItems = [
  {
    label: "Home",
    active: true,
    link: "/",
  },
  {
    label: "About Us",
    link: "/about",
  },
  {
    label: "Our Programs",
    children: [
      { label: "Education", link: "/programs/education" },
      { label: "Healthcare", link: "/programs/healthcare" },
      // { label: "Women Empowerment", link: "/programs/women-empowerment" },
    ],
  },
  {
    label: "Our Media",
    children: [
      { label: "Gallery", link: "/gallery" },
      { label: "Videos", link: "/our-videos" },
      // { label: "News", link: "/news" },
    ],
  },
  {
    label: "Letters To Govt.",
    children: [
      { label: "2024", link: "/letters/2024" },
      { label: "2025", link: "/letters/2025" },
    ],
  },
  {
    label: "Audit Report",
    children: [
      { label: "Annual Report", link: "/audit/annual-report" },
      { label: "Financial Report", link: "/audit/financial-report" },
    ],
  },
  {
    label: "HSF Legal Status",
    link: "/legal",
  },
  {
    label: "Campaigns",
    link: "/campaigns",
  },
  {
    label: "Member Area",
    children: [
      { label: "Login", link: "/auth/sign-in" },
      { label: "Register", link: "/auth/sign-up" },
    ],
  },
  {
    label: "Contact Us",
    link: "/contact-us",
  },
];

export default navItems;