import Breadcrumb from "../../components/Breadcrumb/Breadcrumb";
import "./DoctorSchedule.scss";

const DoctorSchedule = () => {
  const schedules = [
    {
      id: 1,
      day: "Monday",
      time: "09:00 AM - 01:00 PM",
      type: "Consultation",
      location: "Online",
      status: "Available",
    },

    {
      id: 2,
      day: "Tuesday",
      time: "02:00 PM - 06:00 PM",
      type: "Follow-up",
      location: "Clinic",
      status: "Available",
    },

    {
      id: 3,
      day: "Wednesday",
      time: "10:00 AM - 12:00 PM",
      type: "Consultation",
      location: "Online",
      status: "Unavailable",
    },

    {
      id: 4,
      day: "Thursday",
      time: "10:30 AM - 2:00 PM",
      type: "Follow-up",
      location: "Clinic",
      status: "Available",
    },

    {
      id: 5,
      day: "Friday",
      time: "11:00 AM - 03:00 PM",
      type: "Consultation",
      location: "Clinic",
      status: "Available",
    },
  ];

  return (
    <div className="doctor-schedule-page">
      <Breadcrumb
        paths={[
          { label: "Main", to: "/" },
          { label: "Doctor Schedule" },
        ]}
      />

      <div className="page-header">
        <h2>Doctor Schedule</h2>
        <button className="add-btn">+ Add Schedule</button>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Day</th>
              <th>Time</th>
              <th>Type</th>
              <th>Location</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {schedules.map((item) => (
              <tr key={item.id}>
                <td>{item.day}</td>
                <td>{item.time}</td>
                <td>{item.type}</td>
                <td>{item.location}</td>
                <td className={item.status === "Available" ? "available" : "unavailable"}>
                  {item.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DoctorSchedule;
