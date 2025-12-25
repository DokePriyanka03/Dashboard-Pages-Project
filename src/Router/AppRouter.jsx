// src/router/AppRouter.jsx
import { Routes, Route } from "react-router-dom";

// Main Menu Pages
import Dashboard from "../Pages/Dashboard/Dashboard.jsx";
import Patients from "../Pages/Patients/Patients.jsx";
import DoctorSchedule from "../Pages/DoctorSchedule/DoctorSchedule.jsx";
import Appointments from "../Pages/Appointments/Appointments.jsx";
import Chat from "../Pages/Chat/Chat.jsx";
import Consultation from "../Pages/Consultation/Consultation.jsx";

// Affiliate Submenu
import AffiliateDashboard from "../Pages/Affiliate/AffiliateDashboard.jsx";
import ReferralTool from "../Pages/Affiliate/ReferralTool.jsx";
import ProductLinkPage from "../Pages/Product Link page/ProductLinkPage.jsx";
import EarningHistory from "../Pages/Affiliate/EarningHistory.jsx";

// Sub Pages/Clicked button pages
import NewAppointmentModal from "../Components/Modals/NewAppointmentModal.jsx";

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/patients" element={<Patients />} />
      <Route path="/doctor-schedule" element={<DoctorSchedule />} />
      <Route path="/appointments" element={<Appointments />} />
      <Route path="/chat" element={<Chat />} />
      <Route path="/consultation" element={<Consultation />} />

      {/* Affiliate submenu */}
      <Route path="/affiliate/dashboard" element={<AffiliateDashboard />} />
      <Route path="/affiliate/referral-tool" element={<ReferralTool />} />
      <Route path="/affiliate/product-link" element={<ProductLinkPage />} />
      <Route path="/affiliate/earning-history" element={<EarningHistory />} />

      {/* Sub Pages/Clicked button pages */}
      <Route path="/appointments/new" element={<NewAppointmentModal />} />
    </Routes>
  );
};

export default AppRouter;
