import { useState } from "react";
import Breadcrumb from "../../components/Breadcrumb/Breadcrumb";
import NewAppointmentModal from "../../Components/Modals/NewAppointmentModal";
import "./Appointments.scss";

const Appointments = () => {
  const [openModal, setOpenModal] = useState(false);

  
  const [appointments, setAppointments] = useState([
    {
      id: 1,
      patient: "Andrea Lalema",
      doctor: "Dr. Liam Michael",
      date: "22 Oct 2024",
      time: "10:30 AM",
      type: "Consultation",
      mode: "Online",
      status: "Confirmed",
    },
  ]);

  
  const addAppointment = (newAppointment) => {
    setAppointments((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        status: "Confirmed",
        ...newAppointment,
      },
    ]);
  };

  return (
    <div className="appointments-page">
      <Breadcrumb
        paths={[
          { label: "Main", to: "/" },
          { label: "Appointments" },
        ]}
      />

      <div className="page-header">
        <h2>Appointments</h2>
        <button className="add-btn" onClick={() => setOpenModal(true)}>
          + New Appointment
        </button>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Date</th>
              <th>Time</th>
              <th>Type</th>
              <th>Mode</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map((item) => (
              <tr key={item.id}>
                <td>{item.patient}</td>
                <td>{item.doctor}</td>
                <td>{item.date}</td>
                <td>{item.time}</td>
                <td>{item.type}</td>
                <td>{item.mode}</td>
                <td>{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {openModal && (
        <NewAppointmentModal
          onClose={() => setOpenModal(false)}
          onSubmit={addAppointment}
        />
      )}
    </div>
  );
};

export default Appointments;
