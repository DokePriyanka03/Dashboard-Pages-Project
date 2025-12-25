import Breadcrumb from "../../components/Breadcrumb/Breadcrumb";
import "./Consultation.scss";

const Consultation = () => {
  const consultations = [
    {
      id: 1,
      patient: "Andrea Lalema",
      doctor: "Dr. Liam Michael",
      date: "22 Oct 2024",
      time: "10:30 AM",
      mode: "Online",
      status: "Completed",
    },
    {
      id: 2,
      patient: "Smith Bruklin",
      doctor: "Dr. Liam Michael",
      date: "23 Oct 2024",
      time: "12:00 PM",
      mode: "Clinic",
      status: "Ongoing",
    },
    {
      id: 3,
      patient: "William Stephin",
      doctor: "Dr. Liam Michael",
      date: "24 Oct 2024",
      time: "03:00 PM",
      mode: "Online",
      status: "Upcoming",
    },
  ];

  return (
    <div className="consultation-page">
      <Breadcrumb
        paths={[
          { label: "Main", to: "/" },
          { label: "Consultation" },
        ]}
      />

      <div className="page-header">
        <h2>Consultations</h2>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Date</th>
              <th>Time</th>
              <th>Mode</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {consultations.map((item) => (
              <tr key={item.id}>
                <td>{item.patient}</td>
                <td>{item.doctor}</td>
                <td>{item.date}</td>
                <td>{item.time}</td>
                <td>{item.mode}</td>
                <td className={`status ${item.status.toLowerCase()}`}>
                  {item.status}
                </td>
                <td>
                  {item.status === "Ongoing" && (
                    <button className="join-btn">Join</button>
                  )}
                  {item.status === "Upcoming" && (
                    <button className="view-btn">View</button>
                  )}
                  {item.status === "Completed" && (
                    <button className="report-btn">Report</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Consultation;
