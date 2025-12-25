import { useState } from "react";
import "./NewAppointmentModal.scss";

const NewAppointmentModal = ({ onClose, onSubmit }) => {
  const [form, setForm] = useState({
    patient: "",
    doctor: "",
    date: "",
    time: "",
    type: "Consultation",
    mode: "Online",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

   
    onSubmit(form);

    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>New Appointment</h3>

        <form onSubmit={handleSubmit}>
          <input
            name="patient"
            placeholder="Patient Name"
            onChange={handleChange}
            required
          />

          <input
            name="doctor"
            placeholder="Doctor Name"
            onChange={handleChange}
            required
          />

          <input
            type="date"
            name="date"
            onChange={handleChange}
            required
          />

          <input
            type="time"
            name="time"
            onChange={handleChange}
            required
          />

          <select name="type" onChange={handleChange}>
            <option>Consultation</option>
            <option>Follow-up</option>
          </select>

          <select name="mode" onChange={handleChange}>
            <option>Online</option>
            <option>Clinic</option>
          </select>

          <div className="modal-actions">
            <button type="button" className="cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="submit">
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewAppointmentModal;
