import { 
  FaHome,
  FaUserInjured,
  FaCalendarAlt,
  FaComments,
  FaBookMedical,
  FaWallet,
  FaUserFriends
} from "react-icons/fa";

export const menuItems = [
  {
    title: "Dashboard",
    icon: <FaHome />,
    path: "/"
  },
  {
    title: "Patients",
    icon: <FaUserInjured />,
    path: "/patients"
  },
  {
    title: "Doctor Schedule",
    icon: <FaCalendarAlt />,
    path: "/schedule"
  },
  {
    title: "Appointments",
    icon: <FaCalendarAlt />,
    path: "/appointments"
  },
  {
    title: "Chat",
    icon: <FaComments />,
    path: "/chat"
  },
  {
    title: "Consultation",
    icon: <FaBookMedical />,
    path: "/consultation"
  },
  {
    title: "Wallet",
    icon: <FaWallet />,
    path: "/wallet"
  },
  {
    title: "Affiliate",
    icon: <FaUserFriends />,
    children: [
      {
        title: "Dashboard",
        path: "/affiliate/dashboard"
      },
      {
        title: "Referral Tool",
        path: "/affiliate/referral-tool"
      },
      {
        title: "Earning History",
        path: "/affiliate/earning-history"
      }
    ]
  }
];
