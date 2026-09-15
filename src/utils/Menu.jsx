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
      { label: "Women Empowerment", link: "/programs/women-empowerment" },
      { label: "Gau Seva", link: "/programs/gau-seva" },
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
  // {
  //   label: "Letters To Govt.",
  //   children: [
  //     { label: "2024", link: "/letters/2024" },
  //     { label: "2025", link: "/letters/2025" },
  //   ],
  // },
  // {
  //   label: "Audit Report",
  //   children: [
  //     { label: "Annual Report", link: "/audit/annual-report" },
  //     { label: "Financial Report", link: "/audit/financial-report" },
  //   ],
  // },
  // {
  //   label: "SF Legal Status",
  //   link: "/legal",
  // },
  {
    label: "Campaigns",
    link: "/campaigns",
  },
  {
    label: "Member Area",
    children: [
      {
        label: "Login",
        link: "/auth/sign-in",
        isAuth: false,
      },

      {
        label: "Register",
        link: "/auth/sign-up",
        isAuth: false,
      },

      {
        label: "Profile",
        link: "/{{role}}/profile",
        isAuth: true,
        roles: ["admin", "user"],
      },

      {
        label: "Transactions",
        link: "/{{role}}/transactions",
        isAuth: true,
        roles: ["user"],
      },

      {
        label: "Dashboard",
        link: "/{{role}}/dashboard",
        isAuth: true,
        roles: ["admin"],
      },

      {
        label: "Logout",
        action: "logout",
        isAuth: true,
        roles: ["admin", "user"],
      },
    ],
  },
  {
    label: "Contact Us",
    link: "/contact-us",
  },
];

export default navItems;